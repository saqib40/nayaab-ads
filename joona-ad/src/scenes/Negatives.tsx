import {Sequence, useCurrentFrame, useVideoConfig} from "remotion";
import {activeCue, toFrames} from "../timeline";
import {theme} from "../theme";
import {KineticText} from "../components/KineticText";
import {SceneLayout} from "../components/SceneLayout";
import type {SceneProps} from "./types";
import {WordRail} from "../components/WordRail";

const lines = ["No account.", "No subscription.", "No word limits.", "Just your voice."];

export const Negatives = ({scene}: SceneProps) => {
  const {fps} = useVideoConfig();
  const index = activeCue(useCurrentFrame(), scene, fps);
  return (
    <SceneLayout scene={scene} label="03 / Less between you and your words" motif={false} continuous>
      {index < 3 ? <WordRail lines={lines.slice(0, Math.min(3, scene.cues.length))} cues={scene.cues} />
        : <Sequence from={toFrames(scene.cues[3], fps)} layout="none">
          <KineticText text={lines[3]} variant="travel" split="line"
            style={{fontSize: 168, color: theme.accent}} />
        </Sequence>}
    </SceneLayout>
  );
};
