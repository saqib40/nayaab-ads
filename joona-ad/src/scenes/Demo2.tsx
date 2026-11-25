import {Sequence, useCurrentFrame, useVideoConfig} from "remotion";
import {activeCue, release, toFrames} from "../timeline";
import {theme} from "../theme";
import {DemoFootage} from "../components/DemoFootage";
import {KeyCombo} from "../components/Keycap";
import {KineticText} from "../components/KineticText";
import {NumberSlam} from "../components/NumberSlam";
import {SceneLayout} from "../components/SceneLayout";
import type {SceneProps} from "./types";

export const Demo2 = ({scene, assets}: SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const index = activeCue(frame, scene, fps);
  const mac = frame >= toFrames(scene.cues[2], fps);
  return (
    <SceneLayout scene={scene} label="06 / Don't retype. Rewrite." motif={index === 3}>
      {index >= 0 && index < 3 ? <div style={{marginBottom: 28}}>
        <Sequence key={index} from={toFrames(scene.cues[index], fps)} layout="none">
          <KineticText text={["Select text.", "Say the change.", "Rewritten. In place."][index]}
            style={{fontSize: 68}} />
        </Sequence>
      </div> : null}
      <DemoFootage scene={scene} assets={assets} />
      {index >= 0 && index < 3 ? <div style={{marginTop: 30, transform: "scale(0.65)", height: 85}}>
        <KeyCombo rewrite mac={mac} key={String(mac)} />
      </div> : null}
      {index === 3 ? <Sequence from={toFrames(scene.cues[3], fps)} layout="none">
        <div>
          <KineticText text="Light enough for your laptop." style={{
            fontFamily: theme.sans, fontSize: 38, marginBottom: 40,
          }} />
          <NumberSlam value={`Under ${release.memoryMb ?? "[X]"} MB`} />
          {release.memoryMb === null ? <div style={{fontSize: 19, marginTop: 35, color: theme.muted}}>
            MEMORY PLACEHOLDER / measurement required
          </div> : null}
        </div>
      </Sequence> : null}
    </SceneLayout>
  );
};
