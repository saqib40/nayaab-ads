import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 23.333s–27.033s (111 frames @ 30 fps) · "ya tu wait kar raha hai inspiration ka? / apne mental state ke sahi hone ka?"
export const Scene10 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene10.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.0}
    zoomTo={1.05}
    extraFilter="brightness(0.86)"
  />
);
