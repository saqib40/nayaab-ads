import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FPS, TEXT_BLOCKS, TextBlock, VIDEO_SHOTS, VideoShot } from "./timeline";

const ShotLayer: React.FC<{ shot: VideoShot }> = ({ shot }) => {
  const frame = useCurrentFrame();
  const duration = shot.to - shot.from;
  const zoom =
    shot.zoomStart !== undefined && shot.zoomEnd !== undefined
      ? interpolate(frame, [0, duration], [shot.zoomStart, shot.zoomEnd], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  if (!shot.clip) {
    return <AbsoluteFill style={{ backgroundColor: "#000000" }} />;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      <OffthreadVideo
        src={staticFile(shot.clip)}
        startFrom={Math.round((shot.startFrom ?? 0) * FPS)}
        playbackRate={shot.playbackRate ?? 1}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
        }}
      />
      {shot.scrim ? (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(0, 0, 0, ${shot.scrim})`,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

const KineticTextLayer: React.FC<{ block: TextBlock }> = ({ block }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const popScale =
    block.pop === false
      ? 1
      : interpolate(
          spring({
            frame,
            fps,
            config: { damping: 16, stiffness: 320, mass: 0.5 },
          }),
          [0, 1],
          [0.93, 1.0]
        );

  const anchorTransform: Record<NonNullable<TextBlock["anchor"]>, string> = {
    center: "translate(-50%, -50%)",
    topLeft: "translate(0%, 0%)",
    topRight: "translate(-100%, 0%)",
    bottomLeft: "translate(0%, -100%)",
    bottomRight: "translate(-100%, -100%)",
  };

  const transformBase = anchorTransform[block.anchor ?? "center"];

  return (
    <div
      style={{
        position: "absolute",
        left: block.x,
        top: block.y,
        transform: `${transformBase} scale(${popScale})`,
        transformOrigin: "center center",
        textAlign: block.align ?? "center",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        lineHeight: 0.94,
      }}
    >
      {block.spans.map((sp, idx) => {
        const variant = sp.variant ?? "bold";
        const isCondensed = variant === "condensed" || variant === "hollow";
        const isHollow = variant === "hollow";
        const isItalic = variant === "italic";

        return (
          <span
            key={idx}
            style={{
              fontFamily: isCondensed
                ? '"Helvetica Neue Condensed Bold", "DIN Condensed", "Arial Narrow", "Helvetica Neue", sans-serif'
                : '"Helvetica Neue", Helvetica, Arial, sans-serif',
              fontWeight: isCondensed ? 800 : 700,
              fontStretch: isCondensed ? "condensed" : "normal",
              fontStyle: isItalic ? "italic" : "normal",
              fontSize: sp.size ?? 84,
              letterSpacing: sp.kern ?? "-0.055em",
              color: isHollow ? "transparent" : "#FFFFFF",
              WebkitTextStroke: isHollow ? "3.5px #FFFFFF" : undefined,
              textShadow: isHollow
                ? "none"
                : "0 4px 18px rgba(0, 0, 0, 0.58)",
            }}
          >
            {sp.text}
          </span>
        );
      })}
    </div>
  );
};

export const NayaabAd: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Audio src={staticFile("audio/nayaab_bangalore_ad.m4a")} />

      {VIDEO_SHOTS.map((shot, idx) => (
        <Sequence
          key={`shot-${idx}`}
          from={shot.from}
          durationInFrames={shot.to - shot.from}
        >
          <ShotLayer shot={shot} />
        </Sequence>
      ))}

      {TEXT_BLOCKS.map((block) => (
        <Sequence
          key={block.id}
          from={block.from}
          durationInFrames={block.to - block.from}
        >
          <KineticTextLayer block={block} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
