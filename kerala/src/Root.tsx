import React from 'react';
import {Composition} from 'remotion';
import {KeralaBrandVideo} from './KeralaBrandVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KeralaBrand"
        component={KeralaBrandVideo}
        durationInFrames={904}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
