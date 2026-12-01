import {Sequence, useCurrentFrame, useVideoConfig} from "remotion";
import {activeCue, motion, toFrames} from "../timeline";
import {theme} from "../theme";
import {KineticText} from "../components/KineticText";
import {NumberSlam} from "../components/NumberSlam";
import {SceneLayout} from "../components/SceneLayout";
import type {SceneProps} from "./types";

export const Hook = ({scene}: SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const index = activeCue(frame, scene, fps);
  return (
    <SceneLayout scene={scene} label="01 / The old way" motif={false} dark={index === 0 || index === 2}>
      {index >= 0 ? <Sequence key={index} from={toFrames(scene.cues[index], fps)} layout="none">
        {index === 0 ? <div>
          <KineticText text="Voice typing" pace="quick" style={{fontSize: 142}} />
          <KineticText text="shouldn't cost" pace="quick" startFrame={toFrames(motion.wordStagger * 2, fps)}
            style={{fontSize: 142, color: theme.peach, marginTop: 6}} />
        </div> : null}
        {index === 1 ? <NumberSlam value="$15" caption="a month." punch /> : null}
        {index === 2 ? <KineticText text="Or eat" variant="fade" pace="quick" style={{fontSize: 112}} /> : null}
        {index === 3 ? <NumberSlam value="16 GB" caption="of RAM." punch /> : null}
      </Sequence> : null}
    </SceneLayout>
  );
};
