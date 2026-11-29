import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { LightColors } from '../theme/nayaabTokens';

/**
 * Scene 11 (local 0..150 -> global 1410..1560):
 * Cycling Nayaab / ನಯಾಬ್ Dancing Script lockup + "Find your crowd. Keep it Nayaab." + crisp black fade
 */
export const EndCard: React.FC = () => {
  const frame = useCurrentFrame(); // 0..150

  const showKannada = frame >= 36 && frame < 76;

  let wordOpacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
  let wordY = interpolate(frame, [0, 14], [18, 0], { extrapolateRight: 'clamp' });

  if (frame >= 30 && frame < 36) {
    wordOpacity = interpolate(frame, [30, 36], [1, 0]);
    wordY = interpolate(frame, [30, 36], [0, -18]);
  } else if (frame >= 36 && frame < 44) {
    wordOpacity = interpolate(frame, [36, 44], [0, 1]);
    wordY = interpolate(frame, [36, 44], [18, 0]);
  } else if (frame >= 70 && frame < 76) {
    wordOpacity = interpolate(frame, [70, 76], [1, 0]);
    wordY = interpolate(frame, [70, 76], [0, -18]);
  } else if (frame >= 76 && frame < 84) {
    wordOpacity = interpolate(frame, [76, 84], [0, 1]);
    wordY = interpolate(frame, [76, 84], [18, 0]);
  }

  const taglineOpacity = interpolate(frame, [14, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Crisp fade out at 128..143 so last 7 frames hold clean black
  const fadeToBlack = interpolate(frame, [128, 143], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: LightColors.background,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Roboto, sans-serif',
        position: 'relative',
      }}
    >
      <div
        style={{
          height: 120,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateY(${wordY}px)`,
          opacity: wordOpacity,
        }}
      >
        {showKannada ? (
          <span
            style={{
              fontFamily: '"Kannada Sangam MN", "Noto Sans Kannada", sans-serif',
              fontSize: 82,
              fontWeight: 700,
              color: LightColors.primary,
              lineHeight: 1,
            }}
          >
            ನಯಾಬ್
          </span>
        ) : (
          <span
            style={{
              fontFamily: '"Dancing Script", cursive',
              fontSize: 102,
              fontWeight: 700,
              color: LightColors.primary,
              lineHeight: 1,
            }}
          >
            Nayaab
          </span>
        )}
      </div>

      <div
        style={{
          marginTop: 18,
          fontSize: 30,
          fontWeight: 500,
          color: LightColors.accent,
          letterSpacing: -0.2,
          opacity: taglineOpacity,
          textAlign: 'center',
        }}
      >
        Find your crowd. Keep it Nayaab.
      </div>

      <div
        style={{
          marginTop: 34,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          opacity: taglineOpacity,
          fontSize: 15.5,
          fontWeight: 700,
          letterSpacing: 1.3,
          textTransform: 'uppercase',
          color: LightColors.primary,
        }}
      >
        <span>nayaab.app</span>
        <span style={{ color: LightColors.accent }}>·</span>
        <span style={{ color: LightColors.accent, fontWeight: 500 }}>iOS &amp; Android · Bengaluru</span>
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#000000',
          opacity: fadeToBlack,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
