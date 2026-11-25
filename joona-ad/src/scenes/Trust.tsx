import {Sequence, useCurrentFrame, useVideoConfig} from "remotion";
import {activeCue, toFrames} from "../timeline";
import {theme} from "../theme";
import {CloudBadge} from "../components/CloudBadge";
import {KineticText} from "../components/KineticText";
import {SceneLayout} from "../components/SceneLayout";
import type {SceneProps} from "./types";

export const Trust = ({scene}: SceneProps) => {
  const {fps} = useVideoConfig();
  const index = activeCue(useCurrentFrame(), scene, fps);
  return (
    <SceneLayout scene={scene} label="05 / Local by default">
      {index >= 0 ? <Sequence key={index} from={toFrames(scene.cues[index], fps)} layout="none">
        {index === 0 ? <KineticText text="Your voice never leaves your computer."
          variant="fade" style={{fontSize: 98, maxWidth: 1000, margin: "0 auto"}} />
          : <div>
            <KineticText text="Unless you say so." variant="fade" style={{fontSize: 110}} />
            <CloudBadge />
          </div>}
      </Sequence> : null}
      <div style={{marginTop: 38, fontSize: 23, color: theme.muted}}>
        On-device by default. Cloud providers are opt-in.
      </div>
    </SceneLayout>
  );
};
