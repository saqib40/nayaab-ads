import type {ComponentType} from "react";
import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile} from "remotion";
import {LetterboxOverlay} from "./components/LetterboxOverlay";
import {scenes, type SceneId} from "./timeline";
import {theme} from "./theme";
import type {SceneProps} from "./scenes/types";
import {Scene01} from "./scenes/Scene01";
import {Scene02} from "./scenes/Scene02";
import {Scene03} from "./scenes/Scene03";
import {Scene04} from "./scenes/Scene04";
import {Scene05} from "./scenes/Scene05";
import {Scene06} from "./scenes/Scene06";
import {Scene07} from "./scenes/Scene07";
import {Scene08} from "./scenes/Scene08";
import {Scene09} from "./scenes/Scene09";
import {Scene10} from "./scenes/Scene10";
import {Scene11} from "./scenes/Scene11";
import {Scene12} from "./scenes/Scene12";
import {Scene13} from "./scenes/Scene13";

const components = {
  scene01: Scene01,
  scene02: Scene02,
  scene03: Scene03,
  scene04: Scene04,
  scene05: Scene05,
  scene06: Scene06,
  scene07: Scene07,
  scene08: Scene08,
  scene09: Scene09,
  scene10: Scene10,
  scene11: Scene11,
  scene12: Scene12,
  scene13: Scene13,
} satisfies Record<SceneId, ComponentType<SceneProps>>;

export const Main = () => (
  <AbsoluteFill style={{background: theme.background}}>
    {scenes.map((scene) => {
      const Scene = components[scene.id];
      return (
        <Sequence
          key={scene.id}
          from={scene.from}
          durationInFrames={scene.durationInFrames}
          name={`${scene.id} · ref ${scene.refRange[0]}–${scene.refRange[1]}s`}
        >
          <Scene scene={scene} />
        </Sequence>
      );
    })}
    <LetterboxOverlay />
    <Audio src={staticFile("audio/DObeY2LkteC.mp3")} />
  </AbsoluteFill>
);
