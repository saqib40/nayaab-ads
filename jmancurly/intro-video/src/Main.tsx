import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ACTS } from "./timeline";
import { theme } from "./theme";
import { Act1ColdOpen } from "./scenes/Act1ColdOpen";
import { Act2Rules } from "./scenes/Act2Rules";
import { Act3CastAndStakes } from "./scenes/Act3CastAndStakes";
import { Act4ComedyAndLaunch } from "./scenes/Act4ComedyAndLaunch";

export const Main: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <Audio src={staticFile("audio/score_bed_v8.wav")} volume={0.65} />
      <Audio src={staticFile("audio/sfx_stem_v8.wav")} volume={0.85} />

      <Sequence from={ACTS.coldOpen.from} durationInFrames={ACTS.coldOpen.duration} name="Act 1: Cold Open">
        <Act1ColdOpen />
      </Sequence>

      <Sequence from={ACTS.rules.from} durationInFrames={ACTS.rules.duration} name="Act 2: Tight Rules">
        <Act2Rules />
      </Sequence>

      <Sequence from={ACTS.castStakes.from} durationInFrames={ACTS.castStakes.duration} name="Act 3: Cast & 5 Rounds">
        <Act3CastAndStakes />
      </Sequence>

      <Sequence from={ACTS.comedyLaunch.from} durationInFrames={ACTS.comedyLaunch.duration} name="Act 4: Comedy, Round 1 & Cliffhanger">
        <Act4ComedyAndLaunch />
      </Sequence>
    </AbsoluteFill>
  );
};
