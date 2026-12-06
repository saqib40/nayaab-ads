import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 13.333s–16.8s (104 frames @ 30 fps) · "shayad tu wait kar raha hai sahi mauke ka"
export const Scene05 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene05.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.0}
    zoomTo={1.04}
    playbackRate={0.8}
  />
);
