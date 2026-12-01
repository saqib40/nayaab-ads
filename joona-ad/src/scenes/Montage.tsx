import {Sequence, useCurrentFrame, useVideoConfig} from "remotion";
import {activeCue, toFrames} from "../timeline";
import {theme} from "../theme";
import {KineticText} from "../components/KineticText";
import {SceneLayout} from "../components/SceneLayout";
import type {SceneProps} from "./types";

const providers = ["OpenAI", "Anthropic", "Gemini", "Groq", "Ollama"];

export const Montage = ({scene}: SceneProps) => {
  const {fps} = useVideoConfig();
  const index = activeCue(useCurrentFrame(), scene, fps);
  return (
    <SceneLayout scene={scene} label="07 / Your setup. Your choice.">
      {index >= 0 ? <Sequence key={index} from={toFrames(scene.cues[index], fps)} layout="none">
        {index < providers.length
          ? <KineticText text={providers[index]} split="line" variant="scale" pace="quick"
            style={{fontSize: 150, color: theme.accent}} />
          : <div>
            <KineticText text="Bring your own keys." style={{fontSize: 100}} />
            <KineticText text="Or none at all." style={{fontSize: 100, color: theme.accent, marginTop: 15}} />
          </div>}
      </Sequence> : null}
    </SceneLayout>
  );
};
