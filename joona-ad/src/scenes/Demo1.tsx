import {Sequence, useCurrentFrame, useVideoConfig} from "remotion";
import {activeCue, toFrames} from "../timeline";
import {theme} from "../theme";
import {DemoFootage} from "../components/DemoFootage";
import {KineticText} from "../components/KineticText";
import {NumberSlam} from "../components/NumberSlam";
import {SceneLayout} from "../components/SceneLayout";
import {ScriptMorph} from "../components/ScriptMorph";
import type {SceneProps} from "./types";

export const Demo1 = ({scene, assets}: SceneProps) => {
  const {fps} = useVideoConfig();
  const index = activeCue(useCurrentFrame(), scene, fps);
  return (
    <SceneLayout scene={scene} label="04 / Made for the way you speak" motif={index !== 1}>
      {index === 1 ? <div style={{fontSize: 30, marginBottom: 26}}>
        Speak the way you actually talk.
      </div> : null}
      <DemoFootage scene={scene} assets={assets} />
      {index >= 0 && index !== 1 ? <Sequence key={index} from={toFrames(scene.cues[index], fps)} layout="none">
        {index === 0 ? <KineticText text="Speak the way you actually talk."
          style={{fontSize: 104, maxWidth: 1000, margin: "0 auto"}} /> : null}
        {index === 2 ? <div>
          <KineticText text="Any Indian language." style={{fontSize: 104}} />
          <ScriptMorph />
          <div style={{fontSize: 18, color: theme.muted}}>ILLUSTRATIVE EXAMPLE: Hindi to English / replace with recorded example</div>
        </div> : null}
        {index === 3 ? <div>
          <KineticText text="Or use Roman script." style={{fontSize: 90}} />
          <KineticText text="Kal ki meeting ka time badal do." variant="type" split="letters"
            style={{fontFamily: theme.sans, fontSize: 43, marginTop: 42, color: theme.accent}} />
          <div style={{marginTop: 24, fontSize: 18, color: theme.muted}}>ILLUSTRATIVE HINGLISH EXAMPLE / not a live transcription</div>
        </div> : null}
        {index === 4 ? <NumberSlam value="Any" caption="Indian language." /> : null}
      </Sequence> : null}
      <div style={{position: "absolute", bottom: 92, left: 0, right: 0, fontSize: 21, color: theme.muted}}>
        Indian-language support uses opt-in cloud.
      </div>
    </SceneLayout>
  );
};
