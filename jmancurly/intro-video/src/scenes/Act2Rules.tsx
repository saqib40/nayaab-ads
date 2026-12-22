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
import { RuleText, SoftVignette, SplitScreenVR, Subtitle } from "../components/Overlays";

const CleanTitleLeft: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.snap });
  const op = interpolate(frame, [0, 6, f(3.5), f(4.1)], [0, 1, 1, 0], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "64%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 60px",
        opacity: op,
        transform: `scale(${interpolate(p, [0, 1], [0.92, 1])})`,
        zIndex: 22,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: theme.fonts.display,
          fontSize: 84,
          fontWeight: 900,
          color: theme.colors.white,
          letterSpacing: "-0.03em",
          lineHeight: 0.96,
          textAlign: "center",
          textShadow: theme.shadows.title,
          WebkitTextStroke: "2.5px rgba(0,0,0,0.6)",
          paintOrder: "stroke fill",
        }}
      >
        BACKROOMS
      </div>
      <div
        style={{
          fontFamily: theme.fonts.display,
          fontSize: 58,
          fontWeight: 900,
          color: theme.colors.red,
          letterSpacing: "-0.025em",
          lineHeight: 1.05,
          textAlign: "center",
          textShadow: theme.shadows.title,
          WebkitTextStroke: "2px rgba(0,0,0,0.65)",
          paintOrder: "stroke fill",
        }}
      >
        vs. CAPTAIN CLARK
      </div>
    </div>
  );
};

export const Act2Rules: React.FC = () => {
  // Duration = 19.28s (global 7.10 -> 26.38s) — tightened by 2.52s of dead air!
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      {/* 0.00 -> 4.12s: Premise VO */}
      <Sequence from={0} durationInFrames={f(4.12)}>
        <Audio src={staticFile("audio/vo_1_v7.wav")} volume={1.0} />
        <SplitScreenVR
          vrClip="cast_jman.mp4"
          irlClip="irl_vo_premise.mp4"
          vrFilter="brightness(0.55) blur(3px)"
        />
        <CleanTitleLeft />
        <Sequence from={f(0.05)} durationInFrames={f(2.0)}>
          <Subtitle text="i put my friends and i in the backrooms" bottom={58} widthPct={64} size={44} />
        </Sequence>
        <Sequence from={f(2.05)} durationInFrames={f(2.07)}>
          <Subtitle text="to survive against captain clark" bottom={58} widthPct={64} size={46} />
        </Sequence>
      </Sequence>

      {/* 4.12 -> 9.56s: RULE 1 — Explicitly clarifies Clark skin swaps each round! */}
      <Sequence from={f(4.12)} durationInFrames={f(5.44)}>
        <Audio src={staticFile("audio/vo_2_v7.wav")} volume={1.0} />
        <OffthreadVideo
          src={staticFile("clips/rule_clark_lobby_mj.mp4")}
          startFrom={f(0.2)}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.56)" }}
        />
        <SoftVignette strength={0.5} />
        <RuleText
          kicker="RULE 1"
          headline="1 HUNTER vs. 4 FRIENDS"
          subline="one player becomes clark · skin swaps each round"
        />
      </Sequence>

      {/* 9.56 -> 14.22s: RULE 2 */}
      <Sequence from={f(9.56)} durationInFrames={f(4.66)}>
        <Audio src={staticFile("audio/vo_3_v7.wav")} volume={1.0} />
        <OffthreadVideo
          src={staticFile("clips/rule_aerial_maze.mp4")}
          startFrom={f(0.2)}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.84) contrast(1.12)" }}
        />
        <SoftVignette strength={0.48} />
        <RuleText
          kicker="RULE 2"
          headline="KILL ALL 4 IN 15:00"
          subline="and captain clark wins the round"
        />
      </Sequence>

      {/* 14.22 -> 19.28s: RULE 3 */}
      <Sequence from={f(14.22)} durationInFrames={f(5.06)}>
        <Audio src={staticFile("audio/vo_4_v7.wav")} volume={1.0} />
        <OffthreadVideo
          src={staticFile("clips/rule_clark_dead.mp4")}
          startFrom={f(0.2)}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.76)" }}
        />
        <SoftVignette strength={0.42} />
        <RuleText
          kicker="RULE 3"
          headline="SURVIVE OR KILL CLARK"
          subline="for humans to win · 5 rounds total"
          align="top"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
