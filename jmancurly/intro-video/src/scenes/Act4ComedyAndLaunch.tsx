import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { f } from "../timeline";
import { theme } from "../theme";
import { LiveTimerHud, PovLabel, SoftVignette, SplitScreenVR, Subtitle } from "../components/Overlays";

const ComedyBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [f(3.0), f(6.6)], [1.0, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Audio src={staticFile("clips/comedy_sniper_shotgun.mp4")} startFrom={f(0.25)} volume={1.0} />
      <Sequence from={0} durationInFrames={f(3.0)}>
        <OffthreadVideo
          src={staticFile("clips/comedy_sniper_elliot.mp4")}
          startFrom={f(1.2)}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.03)" }}
        />
        <SoftVignette strength={0.28} />
        <PovLabel text="elliot's pov:" />
        <Sequence from={0} durationInFrames={f(1.5)}>
          <Subtitle text="why'd you put a sniper scope" />
        </Sequence>
        <Sequence from={f(1.5)} durationInFrames={f(1.5)}>
          <Subtitle text="on your shotgun?" />
        </Sequence>
      </Sequence>
      <Sequence from={f(3.0)} durationInFrames={f(4.2)}>
        <OffthreadVideo
          src={staticFile("clips/comedy_sniper_arckzy.mp4")}
          startFrom={f(3.3)}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})` }}
        />
        <SoftVignette strength={0.28} />
        <PovLabel text="arckzy's pov:" />
        <Sequence from={0} durationInFrames={f(1.3)}>
          <Subtitle text="uh, for maximum precision" />
        </Sequence>
        <Sequence from={f(1.3)} durationInFrames={f(1.55)}>
          <Subtitle text="so i can get a very close-up angle" size={50} />
        </Sequence>
        <Sequence from={f(2.85)} durationInFrames={f(1.35)}>
          <Subtitle text="on captain clark's face." />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

export const Act4ComedyAndLaunch: React.FC = () => {
  // Duration = 26.00s (global 34.00 -> 60.00s exact!)
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      {/* 0.0 -> 7.2s (global 34.00 -> 41.20s): Full sniper-scope shotgun joke in total silence */}
      <Sequence from={0} durationInFrames={f(7.2)}>
        <ComedyBeat />
      </Sequence>

      {/* 7.2 -> 8.9s (global 41.20 -> 42.90s): Snappy 1.70s Jman camera point */}
      <Sequence from={f(7.2)} durationInFrames={f(1.7)}>
        <Audio src={staticFile("audio/vo_6_short.wav")} volume={1.0} />
        <OffthreadVideo
          src={staticFile("clips/irl_point_tight.mp4")}
          startFrom={0}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%", transform: "scale(1.15)" }}
        />
        <SoftVignette strength={0.34} />
        <Subtitle text="let's go to the backrooms." />
      </Sequence>

      {/* 8.9 -> 12.1s (global 43.23 -> 46.43s): EXACT verified "Alright, you got 15 seconds to get a head start." */}
      <Sequence from={f(8.9)} durationInFrames={f(3.2)}>
        <Audio src={staticFile("audio/headstart_arckzy_v8.wav")} volume={1.0} />
        <OffthreadVideo
          src={staticFile("clips/r1_headstart.mp4")}
          startFrom={f(0.1)}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <SoftVignette strength={0.32} />
        <PovLabel text="round 1 begins" />
        <LiveTimerHud elapsedFramesOffset={0} startSeconds={900} />
        <Subtitle text="alright, you got 15 seconds to get a head start" size={44} />
      </Sequence>

      {/* 12.1 -> 15.7s (global 46.43 -> 50.03s): Flying V into the Backrooms */}
      <Sequence from={f(12.1)} durationInFrames={f(3.6)}>
        <SplitScreenVR
          vrClip="r1_flyingv_enter.mp4"
          irlClip="irl_r1_flyingv.mp4"
          vrStartFrom={f(1.3)}
          irlStartFrom={f(1.3)}
          vrVolume={0.95}
        />
        <SoftVignette strength={0.3} />
        <PovLabel text="jman's pov:" />
        <LiveTimerHud elapsedFramesOffset={f(3.2)} startSeconds={900} />
        <Subtitle text="flying v formation!" widthPct={64} size={50} />
      </Sequence>

      {/* 15.7 -> 18.87s (global 50.03 -> 53.20s): BRAND-NEW Maxo doorway tension (trimmed -0.33s for vo_5) */}
      <Sequence from={f(15.7)} durationInFrames={f(3.17)}>
        <OffthreadVideo
          src={staticFile("clips/r1_maxo_doorway.mp4")}
          volume={0.75}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <SoftVignette strength={0.34} />
        <PovLabel text="maxo's pov:" />
        <LiveTimerHud elapsedFramesOffset={f(6.8)} startSeconds={900} />
      </Sequence>

      {/* 18.87 -> 22.37s (global 53.20 -> 56.70s): Exact verified "where is he? you have a shotgun." (startFrom=2.5s = 1222.5s) */}
      <Sequence from={f(18.87)} durationInFrames={f(3.5)}>
        <SplitScreenVR
          vrClip="r1_contact_end.mp4"
          irlClip="irl_r1_contact.mp4"
          vrStartFrom={f(2.5)}
          irlStartFrom={f(2.5)}
          vrVolume={0.95}
        />
        <SoftVignette strength={0.38} />
        <PovLabel text="jman's pov:" />
        <LiveTimerHud elapsedFramesOffset={f(9.97)} startSeconds={900} />
        <Sequence from={0} durationInFrames={f(1.5)}>
          <Subtitle text="where is he?" widthPct={64} size={52} />
        </Sequence>
        <Sequence from={f(1.5)} durationInFrames={f(2.0)}>
          <Subtitle text="you have a shotgun." widthPct={64} size={48} />
        </Sequence>
      </Sequence>

      {/* 22.37 -> 25.42s (global 56.70 -> 59.75s): Exact verified "run, run this way!" + mixed Elliot scream */}
      <Sequence from={f(22.37)} durationInFrames={f(3.05)}>
        <OffthreadVideo
          src={staticFile("clips/r1_elliot_ending_v8.mp4")}
          startFrom={f(0.3)}
          volume={1.0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <SoftVignette strength={0.40} />
        <PovLabel text="elliot's pov:" />
        <LiveTimerHud elapsedFramesOffset={f(13.47)} startSeconds={900} urgent />
        <Sequence from={f(0.2)} durationInFrames={f(2.85)}>
          <Subtitle text="run, run this way!" />
        </Sequence>
      </Sequence>

      {/* 25.42 -> 25.67s (global 59.75 -> 60.00s): HARD CUT TO PURE BLACK on the scream! */}
      <Sequence from={f(25.42)} durationInFrames={f(0.25)}>
        <AbsoluteFill style={{ backgroundColor: "#000000" }} />
      </Sequence>
    </AbsoluteFill>
  );
};
