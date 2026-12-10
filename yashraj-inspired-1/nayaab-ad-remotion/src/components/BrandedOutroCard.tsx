import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {FONTS} from '../fonts';

/**
 * Beat 11 (29.8s - 34.0s): Minimalist outro — simple black "Nayaab" wordmark
 * centered on a pure white background, echoing nayaab.app's wordmark reveal.
 */
export const BrandedOutroCard: React.FC = () => {
  const frame = useCurrentFrame();

  const reveal = interpolate(frame, [2, 16], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(reveal, [0, 1], [1.08, 1.0]);
  const clipRight = interpolate(reveal, [0, 1], [100, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          fontFamily: FONTS.script,
          fontSize: 184,
          lineHeight: 1.2,
          padding: '0 28px',
          color: '#111111',
          transform: `scale(${scale})`,
          clipPath: `inset(-20% ${clipRight}% -20% -10%)`,
        }}
      >
        Nayaab
      </div>
    </AbsoluteFill>
  );
};
