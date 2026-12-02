import React from "react";
import { Composition } from "remotion";
import { NayaabAd } from "./NayaabAd";
import { CANVAS_HEIGHT, CANVAS_WIDTH, FPS, TOTAL_FRAMES } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NayaabBangaloreAd"
      component={NayaabAd}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
    />
  );
};
