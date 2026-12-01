import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

interface FootageClipProps {
  src: string;
  /** Optional zoom start/end for still photos */
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
  panY?: number;
  objectPosition?: string;
  scrimOpacity?: number;
  stepFrames?: number;
  filter?: string;
}

export const FootageClip: React.FC<FootageClipProps> = ({
  src,
  zoomFrom = 1.05,
  zoomTo = 1.14,
  panX = 0,
  panY = 0,
  objectPosition = "50% 42%",
  scrimOpacity = 0.24,
  stepFrames = 2,
  filter = "contrast(1.06) saturate(0.95) brightness(0.96)",
}) => {
  const rawFrame = useCurrentFrame();
  const isVideo = src.toLowerCase().endsWith(".mp4");

  if (isVideo) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
        <OffthreadVideo
          src={staticFile(src)}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition,
            filter,
          }}
        />
        {scrimOpacity > 0 && (
          <AbsoluteFill
            style={{ backgroundColor: `rgba(0, 0, 0, ${scrimOpacity})` }}
          />
        )}
      </AbsoluteFill>
    );
  }

  const frame = Math.floor(rawFrame / stepFrames) * stepFrames;
  const scale = interpolate(frame, [0, 60], [zoomFrom, zoomTo], {
    extrapolateRight: "clamp",
  });
  const jitterX =
    Math.sin(frame * 1.3) * 2.5 +
    interpolate(frame, [0, 60], [0, panX], { extrapolateRight: "clamp" });
  const jitterY =
    Math.cos(frame * 1.7) * 2.0 +
    interpolate(frame, [0, 60], [0, panY], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          transform: `scale(${scale}) translate(${jitterX}px, ${jitterY}px)`,
          filter,
        }}
      />
      {scrimOpacity > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(0, 0, 0, ${scrimOpacity})`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
