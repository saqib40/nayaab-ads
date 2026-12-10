import type {ComponentType} from "react";
import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame} from "remotion";
import {CaptionsOverlay, EditorialChrome} from "./components/VoxPrimitives";
import {DURATION_IN_FRAMES, scenes, type SceneId} from "./timeline";
import {theme} from "./theme";
import type {SceneProps} from "./scenes/types";
import {Act01Gap} from "./scenes/Act01Gap";
import {Act02Science} from "./scenes/Act02Science";
import {Act03aProtocol} from "./scenes/Act03aProtocol";
import {Act03bOcular} from "./scenes/Act03bOcular";
import {Act04Baseline} from "./scenes/Act04Baseline";
import {Act05Athlete} from "./scenes/Act05Athlete";
import {Act06Duty} from "./scenes/Act06Duty";
import {Act07EndCard} from "./scenes/Act07EndCard";

const components: Record<SceneId, ComponentType<SceneProps>> = {
  act01: Act01Gap,
  act02: Act02Science,
  act03a: Act03aProtocol,
  act03b: Act03bOcular,
  act04: Act04Baseline,
  act05: Act05Athlete,
  act06: Act06Duty,
  act07: Act07EndCard,
};

export const Main = () => {
  const frame = useCurrentFrame();
  const activeScene =
    scenes.find((s) => frame >= s.from && frame < s.from + s.durationInFrames) ?? scenes[0];

  const isDarkChapter =
    activeScene.id === "act03a" ||
    activeScene.id === "act05" ||
    activeScene.id === "act06" ||
    (activeScene.id === "act01" && frame >= activeScene.from + 394) ||
    (activeScene.id === "act03b" && frame >= activeScene.from + 350);

  // Duck music under speaker narration, lift gently on visual interlude & end card
  const musicVolume = interpolate(
    frame,
    [0, 30, 1250, 1265, 1395, 1415, 3530, 3560, DURATION_IN_FRAMES - 45, DURATION_IN_FRAMES],
    [0.14, 0.14, 0.14, 0.28, 0.28, 0.14, 0.14, 0.30, 0.30, 0.0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );

  return (
    <AbsoluteFill style={{backgroundColor: theme.paperBg}}>
      {scenes.map((scene) => {
        const Scene = components[scene.id];
        return (
          <Sequence
            key={scene.id}
            from={scene.from}
            durationInFrames={scene.durationInFrames}
            name={`${scene.id} · ${scene.label}`}
          >
            <Scene scene={scene} />
          </Sequence>
        );
      })}

      <EditorialChrome
        chapter={activeScene.chapter}
        mode={isDarkChapter ? "dark" : "light"}
        progress={frame / DURATION_IN_FRAMES}
      />

      <CaptionsOverlay />

      <Audio src={staticFile("audio/underscore.wav")} volume={musicVolume} />
    </AbsoluteFill>
  );
};
