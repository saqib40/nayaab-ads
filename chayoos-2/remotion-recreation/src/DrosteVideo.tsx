import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  PortalRect,
  SCENES,
  SceneSpec,
  TOTAL_FRAMES,
} from "./scenes";

const zoomEasing = Easing.bezier(0.22, 0.06, 0.32, 1.0);

function getTimelineState(stepFrame: number): {
  sceneIdx: number;
  nextIdx: number;
  u: number;
} {
  const f = ((stepFrame % TOTAL_FRAMES) + TOTAL_FRAMES) % TOTAL_FRAMES;

  if (f >= SCENES[SCENES.length - 1].zoomEnd) {
    return { sceneIdx: 0, nextIdx: 1, u: 0 };
  }

  for (let i = 0; i < SCENES.length; i++) {
    const s = SCENES[i];
    if (f >= s.holdStart && f < s.zoomEnd) {
      const nextIdx = (i + 1) % SCENES.length;
      if (f <= s.zoomStart) {
        return { sceneIdx: i, nextIdx, u: 0 };
      }
      const rawU = (f - s.zoomStart) / (s.zoomEnd - s.zoomStart);
      return { sceneIdx: i, nextIdx, u: Math.min(1, Math.max(0, rawU)) };
    }
  }

  return { sceneIdx: 0, nextIdx: 1, u: 0 };
}

/**
 * Surface-aware realism overlays (screen glare/scanlines, glass reflection,
 * paper/fabric blend, or neon sign bloom) scaled by integrationStrength.
 */
const SurfaceOverlay: React.FC<{
  portal: PortalRect;
  strength: number;
}> = ({ portal, strength }) => {
  if (strength <= 0.01) return null;

  const tintAlpha = (portal.tintOpacity ?? 0.2) * strength;
  const isGlassOrScreen =
    portal.surface === "screen" || portal.surface === "glass";

  return (
    <>
      {portal.surfaceTint && tintAlpha > 0.005 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: portal.surfaceTint,
            opacity: tintAlpha,
            mixBlendMode:
              portal.surface === "paper" || portal.surface === "fabric"
                ? "multiply"
                : "normal",
            pointerEvents: "none",
          }}
        />
      )}

      {isGlassOrScreen && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 36%, rgba(255,255,255,0) 58%)",
            opacity: strength * (portal.surface === "glass" ? 0.95 : 0.65),
            pointerEvents: "none",
          }}
        />
      )}

      {portal.surface === "screen" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(0,0,0,0.16) 0px, rgba(0,0,0,0.16) 1px, transparent 1px, transparent 3px)",
            opacity: strength * 0.45,
            pointerEvents: "none",
          }}
        />
      )}

      {portal.surface === "glow" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: `inset 0 0 28px rgba(255, 215, 145, ${0.35 * strength})`,
            pointerEvents: "none",
          }}
        />
      )}
    </>
  );
};

interface NestedSceneProps {
  sceneIdx: number;
  depth: number;
  steppedFrame: number;
}

const NestedScene: React.FC<NestedSceneProps> = ({
  sceneIdx,
  depth,
  steppedFrame,
}) => {
  const scene: SceneSpec = SCENES[sceneIdx];
  const prevIdx = (sceneIdx - 1 + SCENES.length) % SCENES.length;
  const portal = scene.portalForPrev;

  const portalWidthPx = portal.w * CANVAS_WIDTH;
  const portalHeightPx = portal.w * CANVAS_HEIGHT;
  const portalLeftPx = portal.cx * CANVAS_WIDTH - portalWidthPx / 2;
  const portalTopPx = portal.cy * CANVAS_HEIGHT - portalHeightPx / 2;

  // Subtle live KDS cooking indicator pulse on KDS screens (p04 / p05)
  const isKdsScene = scene.id === "p04" || scene.id === "p05";
  const kdsPulse = 0.55 + 0.45 * Math.sin((steppedFrame / 2) * 0.6);

  return (
    <div
      style={{
        position: "relative",
        width: CANVAS_WIDTH,
        height: CANVAS_HEIGHT,
        overflow: "hidden",
        backgroundColor: "#0a0a0a",
      }}
    >
      <Img
        src={staticFile(scene.src)}
        style={{
          width: CANVAS_WIDTH,
          height: CANVAS_HEIGHT,
          objectFit: "cover",
          display: "block",
        }}
      />

      {isKdsScene && (
        <div
          style={{
            position: "absolute",
            right: scene.id === "p05" ? 310 : 500,
            top: scene.id === "p05" ? 86 : 318,
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: "#38bdf8",
            boxShadow: `0 0 ${8 * kdsPulse}px #38bdf8`,
            opacity: kdsPulse,
            pointerEvents: "none",
          }}
        />
      )}

      {depth > 0 && (
        <div
          style={{
            position: "absolute",
            left: portalLeftPx,
            top: portalTopPx,
            width: portalWidthPx,
            height: portalHeightPx,
            transform: `perspective(900px) rotateX(${portal.rotateXDeg ?? 0}deg) rotateY(${portal.rotateYDeg ?? 0}deg) rotate(${portal.rotateDeg ?? 0}deg)`,
            transformOrigin: "center center",
            borderRadius: portal.borderRadius ?? 3,
            overflow: "hidden",
            boxShadow:
              portal.surface === "glow"
                ? "0 0 18px rgba(255, 200, 120, 0.35), inset 0 0 8px rgba(0, 0, 0, 0.3)"
                : "0 0 14px rgba(0, 0, 0, 0.48), inset 0 0 8px rgba(0, 0, 0, 0.38)",
          }}
        >
          <div
            style={{
              width: CANVAS_WIDTH,
              height: CANVAS_HEIGHT,
              transform: `scale(${portal.w})`,
              transformOrigin: "top left",
            }}
          >
            <NestedScene
              sceneIdx={prevIdx}
              depth={depth - 1}
              steppedFrame={steppedFrame}
            />
          </div>

          <SurfaceOverlay portal={portal} strength={1} />
        </div>
      )}
    </div>
  );
};

export const DrosteVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Match the ~15fps stop-motion film cadence inside 30fps
  const steppedFrame = Math.floor(frame / 2) * 2;
  const { sceneIdx, nextIdx, u } = getTimelineState(steppedFrame);

  const outerScene = SCENES[nextIdx];
  const portal = outerScene.portalForPrev;

  // Exponential zoom-out from z = 1/w -> 1
  const p = zoomEasing(u);
  const zStart = 1 / portal.w;
  const z = Math.pow(zStart, 1 - p);

  const alpha = (z - 1) / (zStart - 1);
  const portalScreenCx = (0.5 + (portal.cx - 0.5) * (1 - alpha)) * CANVAS_WIDTH;
  const portalScreenCy =
    (0.5 + (portal.cy - 0.5) * (1 - alpha)) * CANVAS_HEIGHT;

  const outerTx =
    portalScreenCx - z * (portal.cx - 0.5) * CANVAS_WIDTH - CANVAS_WIDTH / 2;
  const outerTy =
    portalScreenCy - z * (portal.cy - 0.5) * CANVAS_HEIGHT - CANVAS_HEIGHT / 2;

  const heroScale = z * portal.w;
  const heroTx = portalScreenCx - CANVAS_WIDTH / 2;
  const heroTy = portalScreenCy - CANVAS_HEIGHT / 2;

  // Smoothly interpolate 2D + 3D tilt angles from 0 (at u=0) -> portal tilt (at u=1)
  const integrationStrength = interpolate(p, [0, 0.14, 0.58], [0, 0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const portalRot = portal.rotateDeg ?? 0;
  const outerRotateDeg = -portalRot * alpha;
  const heroRotateDeg = portalRot * (1 - alpha);
  const heroRotX = (portal.rotateXDeg ?? 0) * integrationStrength;
  const heroRotY = (portal.rotateYDeg ?? 0) * integrationStrength;

  // Optical macro-to-wide focus pull on outer background (blurred at u=0 -> sharp by p=0.55)
  const outerFocusBlurPx = interpolate(p, [0, 0.55], [3.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle handheld micro-weave during holds (zero at loop boundary 0 / 407)
  const weaveEnvelope = Math.sin(
    (steppedFrame / TOTAL_FRAMES) * Math.PI * 22
  );
  const microDriftX =
    u === 0 ? Math.sin(steppedFrame * 0.37) * 0.9 * weaveEnvelope : 0;
  const microDriftY =
    u === 0 ? Math.cos(steppedFrame * 0.29) * 0.7 * weaveEnvelope : 0;

  const grainSeed = (steppedFrame / 2) % 100;
  const shadowAlpha = 0.48 * integrationStrength;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        overflow: "hidden",
      }}
    >
      {/* Master soundtrack */}
      <Audio
        src={staticFile("audio/bgm.wav")}
        volume={(f) =>
          interpolate(
            f,
            [0, 6, TOTAL_FRAMES - 12, TOTAL_FRAMES - 1],
            [0, 0.92, 0.92, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          )
        }
      />

      {/* Tactile foley cues synced to holds, transitions, screens, and paper */}
      {SCENES.map((s) => {
        const transDur = s.zoomEnd - s.zoomStart;
        const isFastWhip = transDur <= 26;
        return (
          <React.Fragment key={s.id}>
            {s.holdStart > 0 && (
              <Sequence from={s.holdStart} durationInFrames={6}>
                <Audio src={staticFile("audio/shutter.wav")} volume={0.2} />
              </Sequence>
            )}
            <Sequence from={s.zoomStart} durationInFrames={18}>
              <Audio
                src={staticFile("audio/whoosh.wav")}
                volume={isFastWhip ? 0.32 : 0.22}
              />
            </Sequence>
            {s.sfx === "beep" && (
              <Sequence from={s.holdStart} durationInFrames={10}>
                <Audio src={staticFile("audio/beep.wav")} volume={0.22} />
              </Sequence>
            )}
            {s.sfx === "paper" && (
              <Sequence from={s.holdStart} durationInFrames={10}>
                <Audio src={staticFile("audio/paper.wav")} volume={0.28} />
              </Sequence>
            )}
          </React.Fragment>
        );
      })}

      {/* Unified warm analog film color grade */}
      <AbsoluteFill
        style={{
          filter: "contrast(1.06) saturate(0.96) sepia(0.06)",
          transform: `translate(${microDriftX}px, ${microDriftY}px) scale(1.004)`,
        }}
      >
        {/* Outer scene layer (with optical focus-pull blur) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `rotate(${outerRotateDeg}deg)`,
            transformOrigin: `${portalScreenCx}px ${portalScreenCy}px`,
            filter:
              outerFocusBlurPx > 0.05
                ? `blur(${outerFocusBlurPx.toFixed(2)}px)`
                : undefined,
          }}
        >
          <div
            style={{
              width: CANVAS_WIDTH,
              height: CANVAS_HEIGHT,
              transform: `translate(${outerTx}px, ${outerTy}px) scale(${z})`,
              transformOrigin: "center center",
            }}
          >
            <Img
              src={staticFile(outerScene.src)}
              style={{
                width: CANVAS_WIDTH,
                height: CANVAS_HEIGHT,
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        </div>

        {/* Hero scene layer rendered at native screen scale with 3D portal integration */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: CANVAS_WIDTH,
            height: CANVAS_HEIGHT,
            transform: `translate(${heroTx}px, ${heroTy}px) perspective(900px) rotateX(${heroRotX}deg) rotateY(${heroRotY}deg) rotate(${heroRotateDeg}deg) scale(${heroScale})`,
            transformOrigin: "center center",
            borderRadius:
              ((portal.borderRadius ?? 3) / Math.max(0.05, portal.w)) *
              integrationStrength,
            overflow: "hidden",
            boxShadow:
              integrationStrength > 0.01
                ? portal.surface === "glow"
                  ? `0 0 ${(20 / portal.w) * integrationStrength}px rgba(255, 200, 120, ${0.38 * integrationStrength})`
                  : `0 0 ${(14 / portal.w) * integrationStrength}px rgba(0, 0, 0, ${shadowAlpha})`
                : "none",
          }}
        >
          <NestedScene
            sceneIdx={sceneIdx}
            depth={2}
            steppedFrame={steppedFrame}
          />

          <SurfaceOverlay portal={portal} strength={integrationStrength} />

          {integrationStrength > 0.05 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                boxShadow: `inset 0 0 ${(10 / portal.w) * integrationStrength}px rgba(0, 0, 0, ${0.36 * integrationStrength})`,
                pointerEvents: "none",
              }}
            />
          )}
        </div>
      </AbsoluteFill>

      {/* Subtle animated 35mm film grain overlay */}
      <svg
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.075,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      >
        <filter id={`grain-${grainSeed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves={2}
            seed={grainSeed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          filter={`url(#grain-${grainSeed})`}
        />
      </svg>

      {/* Subtle lens vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.3) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
