import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

// Reference range: 9.967s–13.333s (101 frames @ 30 fps) · "abey kis cheez ka wait kar rahe ho? / kis cheez ka intezar hai?"
export const Scene04 = ({scene}: SceneProps) => (
  <ClipScene
    clipFile="clips/scene04.mp4"
    durationInFrames={scene.durationInFrames}
    zoomFrom={1.02}
    zoomTo={1.06}
  />
);
