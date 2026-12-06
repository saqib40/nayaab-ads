import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 28.033s–29.467s (43 frames @ 30 fps) · "duniya se kisi tareeke ke ishaare ka?"
export const Scene12 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene12.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.0}
    zoomTo={1.06}
  />
);
