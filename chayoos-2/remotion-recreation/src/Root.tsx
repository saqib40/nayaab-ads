import React from "react";
import { Composition } from "remotion";
import { DrosteVideo } from "./DrosteVideo";
import { CANVAS_HEIGHT, CANVAS_WIDTH, FPS, TOTAL_FRAMES } from "./scenes";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ChaayosDroste"
      component={DrosteVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
    />
  );
};
