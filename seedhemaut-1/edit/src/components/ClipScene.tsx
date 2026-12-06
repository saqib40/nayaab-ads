import {AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from "remotion";
import {letterbox, theme} from "../theme";

export type ClipSceneProps = {
  clipFile: string;
  durationInFrames: number;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
  panY?: number;
  playbackRate?: number;
  blurPx?: number;
  extraFilter?: string;
  /** Quantize frame updates (e.g. 5 frames) to emulate low-shutter stepped motion. */
  stepIntervalFrames?: number;
};

export const ClipScene = ({
  clipFile,
  durationInFrames,
  zoomFrom = 1.0,
  zoomTo = 1.04,
  panX = 0,
  panY = 0,
  playbackRate = 1,
  blurPx = 0,
  extraFilter = "",
  stepIntervalFrames,
}: ClipSceneProps) => {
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

  const filter = [
    theme.footageFilter,
    extraFilter,
    blurPx > 0 ? `blur(${blurPx}px)` : "",
  ]
    .filter(Boolean)
    .join(" ");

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
          backgroundColor: "#0a0a0e",
        }}
      >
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
        {/* Subtle twilight mood grade + soft vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(180deg, rgba(10,12,20,0.20) 0%, ${theme.tintOverlay} 60%, rgba(4,4,8,0.48) 100%)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
