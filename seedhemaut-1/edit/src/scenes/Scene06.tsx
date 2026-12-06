import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 16.8s–17.867s (32 frames @ 30 fps) · "ke kab gharwalo se permission mile"
export const Scene06 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene06.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.0}
    zoomTo={1.05}
    panY={-4}
  />
);
