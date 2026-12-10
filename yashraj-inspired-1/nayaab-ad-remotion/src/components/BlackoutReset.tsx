import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COLORS} from '../data/timeline';
import {FONTS} from '../fonts';

/**
 * Beat 7 (17.5s - 18.8s): 1.3-second pure black word-by-word breathing reset (Strip F).
 */
export const BlackoutReset: React.FC = () => {
  const frame = useCurrentFrame();

  let text = 'ACTUAL';
  if (frame >= 18) {
    text = 'ACTUAL HUMANS. OUTSIDE.';
  } else if (frame >= 8) {
    text = 'ACTUAL HUMANS.';
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050505',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          fontFamily: FONTS.body,
          fontSize: 24,
          fontWeight: 600,
          letterSpacing: '0.14em',
          color: COLORS.white,
          textTransform: 'uppercase',
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};
