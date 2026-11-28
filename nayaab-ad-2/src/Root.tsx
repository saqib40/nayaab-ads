import React from 'react';
import { Composition } from 'remotion';
import { NayaabBrandLaunch } from './NayaabBrandLaunch';
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NayaabBrandLaunch"
      component={NayaabBrandLaunch}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
