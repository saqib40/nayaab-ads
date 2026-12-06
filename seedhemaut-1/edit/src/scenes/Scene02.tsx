import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 3.133s–6.5s (101 frames @ 30 fps) · "shuruaat hoti hai ek sawal se"
export const Scene02 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene02.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.03}
    zoomTo={1.0}
    playbackRate={0.75}
    extraFilter="brightness(0.84)"
  />
);
