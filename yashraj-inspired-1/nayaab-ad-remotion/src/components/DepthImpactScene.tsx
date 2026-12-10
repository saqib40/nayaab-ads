import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {COLORS, MEDIA} from '../data/timeline';
import {FONTS} from '../fonts';
import {EditorialVignette, MediaFrame} from './MediaHelpers';
import {CameraRig} from './MotionPrimitives';

const IMPACT_WORDS = [
  {word: 'LEAVE', start: 0},
  {word: 'YOUR', start: 18},
  {word: 'ROOM', start: 36},
  {word: 'RIGHT', start: 54},
  {word: 'NOW', start: 72},
];

/**
 * Beat 8 (18.8s - 22.8s): Tall condensed impact words synced with 4-frame camera punch-zooms (Strip G).
 */
export const DepthImpactScene: React.FC = () => {
  const frame = useCurrentFrame();

  const currentIdx = IMPACT_WORDS.reduce(
    (acc, item, i) => (frame >= item.start ? i : acc),
    0,
  );
  const active = IMPACT_WORDS[currentIdx];
  const localFrame = frame - active.start;

  // Fast 4-frame easeOutExpo vertical & scale snap on each new word
  const snapScale = interpolate(localFrame, [0, 4], [1.14, 1.0], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const snapStretch = interpolate(localFrame, [0, 4], [1.54, 1.38], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <CameraRig
        snapFrom={1.1}
        snapFrames={6}
        zoomFrom={1.0}
        zoomTo={1.16}
        handheld={1.0}
        pulseFrames={[0, 18, 36, 54, 72]}
        pulseStrength={0.05}
      >
        <MediaFrame
          src={MEDIA.clipAcoustic}
          warmGrade
          scaleFrom={1.02}
          scaleTo={1.08}
          objectPosition="center 30%"
        />
      </CameraRig>
      <EditorialVignette />

      {/* Tall condensed word positioned beside subject */}
      <div
        style={{
          position: 'absolute',
          right: 110,
          top: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontFamily: FONTS.impact,
            fontSize: 320,
            lineHeight: 0.85,
            color: COLORS.white,
            letterSpacing: '-0.02em',
            transform: `scale(${snapScale}) scaleY(${snapStretch})`,
            textShadow: '0 10px 40px rgba(0,0,0,0.45)',
          }}
        >
          {active.word}
        </div>
      </div>
    </AbsoluteFill>
  );
};
