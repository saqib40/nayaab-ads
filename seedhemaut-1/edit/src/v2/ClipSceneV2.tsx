import {AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from "remotion";
import {letterbox, theme} from "../theme";

export type ClipSceneV2Props = {
  clipFile: string;
  durationInFrames: number;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
  panY?: number;
  playbackRate?: number;
  blurPx?: number;
  /** Retain crimson stage colour as the single earned colour burst. */
  isRedSpark?: boolean;
  /** Quantize frame updates for stepped shutter-drag motion. */
  stepIntervalFrames?: number;
  /** Dim footage over the outro tail. */
  dimOut?: boolean;
  extraBrightness?: number;
};

export const ClipSceneV2 = ({
  clipFile,
  durationInFrames,
  zoomFrom = 1.0,
  zoomTo = 1.04,
  panX = 0,
  panY = 0,
  playbackRate = 1,
  blurPx = 0,
  isRedSpark = false,
  stepIntervalFrames,
  dimOut = false,
  extraBrightness = 1,
}: ClipSceneV2Props) => {
  const frame = useCurrentFrame();
  const effectiveFrame = stepIntervalFrames
    ? Math.floor(frame / stepIntervalFrames) * stepIntervalFrames
    : frame;

  const scale = interpolate(
    effectiveFrame,
    [0, Math.max(1, durationInFrames - 1)],
    [zoomFrom, zoomTo],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );

  // Dim footage smoothly as the final question lands, fading to black in last 14 frames
  const outroDim = dimOut
    ? interpolate(frame, [0, 32, 68, 86, 100], [1, 1, 0.34, 0.25, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const baseGrade = isRedSpark
    ? `grayscale(0.14) contrast(1.18) brightness(${0.86 * extraBrightness}) saturate(1.25)`
    : `grayscale(0.88) contrast(1.14) brightness(${0.76 * extraBrightness}) sepia(0.08)`;

  const filter = [baseGrade, blurPx > 0 ? `blur(${blurPx}px)` : ""]
    .filter(Boolean)
    .join(" ");

  // Shift subtle grain offset each frame for organic 35mm texture
  const grainOffsetX = ((frame * 37) % 120) - 60;
  const grainOffsetY = ((frame * 53) % 120) - 60;

  return (
    <AbsoluteFill style={{backgroundColor: theme.background}}>
      <div
        style={{
          position: "absolute",
          top: letterbox.windowTop,
          left: 0,
          width: letterbox.width,
          height: letterbox.windowHeight,
          overflow: "hidden",
          backgroundColor: "#060609",
        }}
      >
        <div style={{width: "100%", height: "100%", opacity: outroDim}}>
          <OffthreadVideo
            src={staticFile(clipFile)}
            muted
            playbackRate={playbackRate}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: `${50 + panX}% ${50 + panY}%`,
              transform: `scale(${scale})`,
              filter,
            }}
          />
        </div>

        {/* Cool silver-slate tint + soft edge vignette melting into black letterbox */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: isRedSpark
              ? "radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.62) 100%)"
              : "radial-gradient(ellipse at center, rgba(16,20,30,0.12) 40%, rgba(0,0,0,0.72) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 82%, rgba(0,0,0,0.68) 100%)",
          }}
        />

        {/* Subtle 35mm film grain */}
        <svg
          width={letterbox.width + 120}
          height={letterbox.windowHeight + 120}
          style={{
            position: "absolute",
            left: grainOffsetX,
            top: grainOffsetY,
            opacity: 0.045 * outroDim,
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
        >
          <filter id="v2-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.78"
              numOctaves={2}
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#v2-grain)" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
