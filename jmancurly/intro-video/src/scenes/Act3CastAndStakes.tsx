import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { f } from "../timeline";
import { theme } from "../theme";
import { PovLabel, SoftVignette, SplitScreenVR } from "../components/Overlays";

const FiveRoundsTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.snap });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 22,
      }}
    >
      <div style={{ textAlign: "center", transform: `scale(${interpolate(p, [0, 1], [0.88, 1])})` }}>
        <div
          style={{
            fontFamily: theme.fonts.display,
            fontSize: 136,
            fontWeight: 900,
            color: theme.colors.yellow,
            letterSpacing: "-0.03em",
            lineHeight: 0.95,
            textShadow: theme.shadows.title,
            WebkitTextStroke: "3px rgba(0,0,0,0.6)",
            paintOrder: "stroke fill",
          }}
        >
          5 ROUNDS
        </div>
        <div
          style={{
            fontFamily: theme.fonts.display,
            fontSize: 44,
            fontWeight: 800,
            color: theme.colors.white,
            letterSpacing: "-0.02em",
            marginTop: 10,
            textShadow: theme.shadows.text,
            WebkitTextStroke: "1.5px rgba(0,0,0,0.55)",
            paintOrder: "stroke fill",
          }}
        >
          who survives all 5?
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Act3CastAndStakes: React.FC = () => {
  // Duration = 7.62s (global 26.38 -> 34.00s)
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <Sequence from={0} durationInFrames={f(6.0)}>
        <Audio src={staticFile("audio/cast_bed.wav")} volume={0.92} />
      </Sequence>

      <Sequence from={0} durationInFrames={f(1.65)}>
        <SplitScreenVR vrClip="cast_jman_v4.mp4" irlClip="irl_cast_v4.mp4" vrVolume={0} />
        <SoftVignette strength={0.28} />
        <PovLabel text="jman's pov:" size={52} />
      </Sequence>

      <Sequence from={f(1.65)} durationInFrames={f(1.25)}>
        <OffthreadVideo src={staticFile("clips/cast_maxo_v4.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <SoftVignette strength={0.28} />
        <PovLabel text="maxo's pov:" size={52} />
      </Sequence>

      <Sequence from={f(2.9)} durationInFrames={f(1.0)}>
        <OffthreadVideo src={staticFile("clips/cast_elliot_v4.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <SoftVignette strength={0.28} />
        <PovLabel text="elliot's pov:" size={52} />
      </Sequence>

      <Sequence from={f(3.9)} durationInFrames={f(0.85)}>
        <OffthreadVideo src={staticFile("clips/cast_arckzy_v4.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <SoftVignette strength={0.28} />
        <PovLabel text="arckzy's pov:" size={52} />
      </Sequence>

      <Sequence from={f(4.75)} durationInFrames={f(1.25)}>
        <OffthreadVideo src={staticFile("clips/cast_majora_v4.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <SoftVignette strength={0.28} />
        <PovLabel text="majora's pov:" size={52} />
      </Sequence>

      {/* 6.00 -> 7.95s: Clean vo_5_clean_v8.wav ("We're playing 5 rounds total." finishes completely!) */}
      <Sequence from={f(6.0)} durationInFrames={f(1.95)}>
        <Audio src={staticFile("audio/vo_5_clean_v8.wav")} volume={1.0} />
        <OffthreadVideo
          src={staticFile("clips/r5_scaffolding_bg.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.50) blur(2px)" }}
        />
        <SoftVignette strength={0.52} />
        <FiveRoundsTitle />
      </Sequence>
    </AbsoluteFill>
  );
};
