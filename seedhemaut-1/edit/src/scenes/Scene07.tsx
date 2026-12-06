import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 17.867s–18.533s (20 frames @ 30 fps) · "taaki tu wo kar sake jo"
export const Scene07 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene07.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.04}
    zoomTo={1.1}
    blurPx={6}
  />
);
