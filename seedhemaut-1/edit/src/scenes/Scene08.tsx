import {AbsoluteFill, Sequence} from "remotion";
import {ClipScene} from "../components/ClipScene";
import type {SceneProps} from "./types";

const SPLIT_FRAME = 48; // 20.133s internal cut observed in zoom 19.0-22.0@30

// Reference range: 18.533s–21.667s (94 frames @ 30 fps) · "tereko zindagi mei humesha se karna hai"
export const Scene08 = ({scene}: SceneProps) => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={SPLIT_FRAME}>
      <ClipScene
        clipFile="clips/scene08a.mp4"
        durationInFrames={SPLIT_FRAME}
        zoomFrom={1.0}
        zoomTo={1.06}
        stepIntervalFrames={5}
      />
    </Sequence>
    <Sequence from={SPLIT_FRAME} durationInFrames={scene.durationInFrames - SPLIT_FRAME}>
      <ClipScene
        clipFile="clips/scene08b.mp4"
        durationInFrames={scene.durationInFrames - SPLIT_FRAME}
        zoomFrom={1.0}
        zoomTo={1.04}
      />
    </Sequence>
  </AbsoluteFill>
);
