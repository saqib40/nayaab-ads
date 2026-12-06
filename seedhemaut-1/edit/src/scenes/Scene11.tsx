import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 27.033s–28.033s (30 frames @ 30 fps) · "duniya se kisi tareeke ke ishaare ka?"
export const Scene11 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene11.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.02}
    zoomTo={1.06}
  />
);
