import React from "react";
import { Composition } from "remotion";
import { LetItRipComposition } from "./LetItRipComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={LetItRipComposition}
      durationInFrames={456}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
