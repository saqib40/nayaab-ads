import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 29.467s–32.233s (83 frames @ 30 fps) · "what are you waiting for?"
export const Scene13 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene13.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.0}
    zoomTo={1.05}
    extraFilter="brightness(0.92)"
  />
);
