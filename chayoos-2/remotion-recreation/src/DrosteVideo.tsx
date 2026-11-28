import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  SCENES,
  SceneSpec,
  TOTAL_FRAMES,
} from "./scenes";

const zoomEasing = Easing.bezier(0.22, 0.06, 0.32, 1.0);

/**
 * Finds the active hero scene index, outgoing next scene index, and zoom progress u in [0, 1].
 * u === 0 during the hold; u transitions 0 -> 1 during zoomOut.
 */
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

interface NestedSceneProps {
  sceneIdx: number;
  depth: number;
}

/**
 * Renders a photo with its older nested portals recursively inside it.
 * Only used for scale <= 1 layers so Chromium never downscales-then-upscales.
 */
const NestedScene: React.FC<NestedSceneProps> = ({ sceneIdx, depth }) => {
  const scene: SceneSpec = SCENES[sceneIdx];
  const prevIdx = (sceneIdx - 1 + SCENES.length) % SCENES.length;
  const portal = scene.portalForPrev;

  const portalWidthPx = portal.w * CANVAS_WIDTH;
  const portalHeightPx = portal.w * CANVAS_HEIGHT;
  const portalLeftPx = portal.cx * CANVAS_WIDTH - portalWidthPx / 2;
  const portalTopPx = portal.cy * CANVAS_HEIGHT - portalHeightPx / 2;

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

      {depth > 0 && (
        <div
          style={{
            position: "absolute",
            left: portalLeftPx,
            top: portalTopPx,
            width: portalWidthPx,
            height: portalHeightPx,
            transform: `rotate(${portal.rotateDeg ?? 0}deg)`,
            transformOrigin: "center center",
            borderRadius: portal.borderRadius ?? 3,
            overflow: "hidden",
            boxShadow:
              "0 0 14px rgba(0, 0, 0, 0.45), inset 0 0 8px rgba(0, 0, 0, 0.38)",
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
            <NestedScene sceneIdx={prevIdx} depth={depth - 1} />
          </div>

          {portal.surfaceTint && (portal.tintOpacity ?? 0.2) > 0 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: portal.surfaceTint,
                opacity: portal.tintOpacity ?? 0.2,
                pointerEvents: "none",
              }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export const DrosteVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Match the reference video's ~15fps stop-motion cadence inside 30fps
  const steppedFrame = Math.floor(frame / 2) * 2;
  const { sceneIdx, nextIdx, u } = getTimelineState(steppedFrame);

  const outerScene = SCENES[nextIdx];
  const portal = outerScene.portalForPrev;

  // Exponential zoom-out from z = 1/w (portal fills screen) to z = 1 (outer photo fills screen)
  const p = zoomEasing(u);
  const zStart = 1 / portal.w;
  const z = Math.pow(zStart, 1 - p);

  // Linear interpolation in alpha = (z - 1) / (zStart - 1) guarantees zero black bars at all t
  const alpha = (z - 1) / (zStart - 1);
  const portalScreenCx = (0.5 + (portal.cx - 0.5) * (1 - alpha)) * CANVAS_WIDTH;
  const portalScreenCy =
    (0.5 + (portal.cy - 0.5) * (1 - alpha)) * CANVAS_HEIGHT;

  // Center of outer photo in screen coordinates (relative to canvas center)
  const outerTx =
    portalScreenCx - z * (portal.cx - 0.5) * CANVAS_WIDTH - CANVAS_WIDTH / 2;
  const outerTy =
    portalScreenCy - z * (portal.cy - 0.5) * CANVAS_HEIGHT - CANVAS_HEIGHT / 2;

  // Hero photo direct screen transform (never downscaled-then-upscaled!)
  const heroScale = z * portal.w;
  const heroTx = portalScreenCx - CANVAS_WIDTH / 2;
  const heroTy = portalScreenCy - CANVAS_HEIGHT / 2;

  // Smoothly counter-rotate around the portal's screen center so hero starts dead-level at u=0
  const portalRot = portal.rotateDeg ?? 0;
  const outerRotateDeg = -portalRot * alpha;
  const heroRotateDeg = portalRot * (1 - alpha);

  // Fade in portal bezel shadow & ambient tint only as hero photo shrinks into outer scene
  const integrationStrength = interpolate(p, [0, 0.14, 0.55], [0, 0.28, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tintAlpha = (portal.tintOpacity ?? 0.2) * integrationStrength;
  const shadowAlpha = 0.45 * integrationStrength;

  const grainSeed = (steppedFrame / 2) % 100;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        overflow: "hidden",
      }}
    >
      <Audio
        src={staticFile("audio/bgm.wav")}
        volume={(f) =>
          interpolate(
            f,
            [0, 6, TOTAL_FRAMES - 12, TOTAL_FRAMES - 1],
            [0, 1, 1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          )
        }
      />

      {/* Film grade wrapper */}
      <AbsoluteFill
        style={{
          filter: "contrast(1.04) saturate(0.95)",
        }}
      >
        {/* Outer scene layer (zooms from 1/w -> 1), rotated around portalScreenCenter */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `rotate(${outerRotateDeg}deg)`,
            transformOrigin: `${portalScreenCx}px ${portalScreenCy}px`,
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

        {/* Hero scene layer rendered at native screen scale (1.0 -> w) with nested recursion */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: CANVAS_WIDTH,
            height: CANVAS_HEIGHT,
            transform: `translate(${heroTx}px, ${heroTy}px) rotate(${heroRotateDeg}deg) scale(${heroScale})`,
            transformOrigin: "center center",
            borderRadius:
              ((portal.borderRadius ?? 3) / Math.max(0.05, portal.w)) *
              integrationStrength,
            overflow: "hidden",
            boxShadow:
              integrationStrength > 0.01
                ? `0 0 ${(14 / portal.w) * integrationStrength}px rgba(0, 0, 0, ${shadowAlpha})`
                : "none",
          }}
        >
          <NestedScene sceneIdx={sceneIdx} depth={2} />

          {portal.surfaceTint && tintAlpha > 0.005 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: portal.surfaceTint,
                opacity: tintAlpha,
                pointerEvents: "none",
              }}
            />
          )}

          {integrationStrength > 0.05 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                boxShadow: `inset 0 0 ${(10 / portal.w) * integrationStrength}px rgba(0, 0, 0, ${0.38 * integrationStrength})`,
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
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 62%, rgba(0,0,0,0.28) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
