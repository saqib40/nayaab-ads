import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 6.5s–9.967s (104 frames @ 30 fps) · "toh sawal pucha jaata hai ki"
export const Scene03 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene03.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.0}
    zoomTo={1.05}
    panY={-6}
  />
);
