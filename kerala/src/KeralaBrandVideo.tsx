import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {LayoutGridScene} from './scenes/LayoutGridScene';
import {OutroScene} from './scenes/OutroScene';
import {PrintedMatterCollage} from './scenes/PrintedMatterCollage';
import {ToneMontage} from './scenes/ToneMontage';

/**
 * Main 30.13s (904 frames @ 30fps) Kerala brand film imitating demo.mp4.
 */
export const KeralaBrandVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
      <Audio src={staticFile('audio/demo_audio.m4a')} />

      {/* Part 1: 7 / Tone montage + split frames + full-bleed Kerala reveal (0..362) */}
      <Sequence from={0} durationInFrames={363}>
        <ToneMontage />
      </Sequence>

      {/* Part 2: 8 / Layout margins & 8-column grids (363..531) */}
      <Sequence from={363} durationInFrames={169}>
        <LayoutGridScene />
      </Sequence>

      {/* Part 3: 9 / Applications / Printed Matter collage (532..744) */}
      <Sequence from={532} durationInFrames={213}>
        <PrintedMatterCollage />
      </Sequence>

      {/* Part 4: Kerala geometric emblem bloom -> wordmark type-on (745..903) */}
      <Sequence from={745} durationInFrames={159}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
