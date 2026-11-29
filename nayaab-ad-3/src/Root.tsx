import React from 'react';
import { Composition } from 'remotion';
import { NayaabAd } from './NayaabAd';
import { FPS, TOTAL_FRAMES } from './timeline';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NayaabAd-16x9"
      component={NayaabAd}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
