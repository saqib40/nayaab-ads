import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 0s–3.133s (94 frames @ 30 fps) · "shuruaat Seedhe Maut se nahi hoti"
export const Scene01 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene01.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.0}
    zoomTo={1.04}
  />
);
