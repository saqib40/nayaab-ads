import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 21.667s–23.333s (50 frames @ 30 fps) · "ya tu wait kar raha hai"
export const Scene09 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene09.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.0}
    zoomTo={1.05}
    extraFilter="brightness(0.84)"
  />
);
