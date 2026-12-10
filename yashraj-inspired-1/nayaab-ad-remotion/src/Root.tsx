import React from 'react';
import {Composition} from 'remotion';
import {AD_CONFIG} from './data/timeline';
import {NayaabAd} from './NayaabAd';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NayaabAd"
      component={NayaabAd}
      durationInFrames={AD_CONFIG.durationInFrames}
      fps={AD_CONFIG.fps}
      width={AD_CONFIG.width}
      height={AD_CONFIG.height}
      defaultProps={{
        showBeatHud: false,
        bgmFile: 'audio/bgm.mp3',
        bgmVolume: 0.92,
      }}
    />
  );
};
