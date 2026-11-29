import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { DarkColors } from '../theme/nayaabTokens';

/**
 * Part 4 (local 0..90 -> global 810..900 -> 27s..30s):
 * High-contrast Nayaab Dark Mode resolve with mobile App Store & Play Store callout
 */
export const CalendarEndCard: React.FC = () => {
  const frame = useCurrentFrame(); // 0..90
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  const showKannada = frame >= 22 && frame < 46;

  let wordOpacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  let wordY = interpolate(frame, [0, 8], [12, 0], { extrapolateRight: 'clamp' });

  if (frame >= 20 && frame < 22) {
    wordOpacity = interpolate(frame, [20, 22], [1, 0]);
    wordY = interpolate(frame, [20, 22], [0, -10]);
  } else if (frame >= 22 && frame < 25) {
    wordOpacity = interpolate(frame, [22, 25], [0, 1]);
    wordY = interpolate(frame, [22, 25], [10, 0]);
  } else if (frame >= 44 && frame < 46) {
    wordOpacity = interpolate(frame, [44, 46], [1, 0]);
    wordY = interpolate(frame, [44, 46], [0, -10]);
  } else if (frame >= 46 && frame < 49) {
    wordOpacity = interpolate(frame, [46, 49], [0, 1]);
    wordY = interpolate(frame, [46, 49], [10, 0]);
  }

  const copyOpacity = interpolate(frame, [6, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(frame, [74, 88], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: DarkColors.background,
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
          opacity: fadeOut,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: isPortrait ? '0 72px 96px' : 0,
        }}
      >
        <div
          style={{
            height: isPortrait ? 132 : 112,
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
                fontSize: isPortrait ? 96 : 82,
                fontWeight: 700,
                color: DarkColors.primary,
                lineHeight: 1,
              }}
            >
              ನಯಾಬ್
            </span>
          ) : (
            <span
              style={{
                fontFamily: '"Dancing Script", cursive',
                fontSize: isPortrait ? 120 : 102,
                fontWeight: 700,
                color: DarkColors.primary,
                lineHeight: 1,
              }}
            >
              Nayaab
            </span>
          )}
        </div>

        <div
          style={{
            marginTop: isPortrait ? 28 : 22,
            fontSize: isPortrait ? 52 : 44,
            fontWeight: 900,
            color: DarkColors.primary,
            letterSpacing: -0.6,
            lineHeight: 1.15,
            opacity: copyOpacity,
            textAlign: 'center',
          }}
        >
          Six months is long enough.
        </div>

        <div
          style={{
            marginTop: isPortrait ? 14 : 10,
            fontSize: isPortrait ? 38 : 32,
            fontWeight: 500,
            color: DarkColors.accent,
            opacity: copyOpacity,
            textAlign: 'center',
          }}
        >
          Find a plan on Nayaab.
        </div>

        <div
          style={{
            marginTop: isPortrait ? 48 : 40,
            display: 'flex',
            alignItems: 'center',
            gap: isPortrait ? 18 : 14,
            opacity: copyOpacity,
          }}
        >
          {['App Store', 'Google Play'].map((store) => (
            <span
              key={store}
              style={{
                padding: isPortrait ? '12px 24px' : '9px 18px',
                borderRadius: 999,
                border: `1.5px solid ${DarkColors.border}`,
                fontSize: isPortrait ? 18 : 14.5,
                fontWeight: 700,
                letterSpacing: 0.6,
                color: DarkColors.primary,
              }}
            >
              {store}
            </span>
          ))}
        </div>

        <div
          style={{
            marginTop: isPortrait ? 26 : 20,
            fontSize: isPortrait ? 16 : 13.5,
            fontWeight: 500,
            letterSpacing: 1.2,
            textTransform: 'uppercase',
            color: DarkColors.accent,
            opacity: copyOpacity,
            textAlign: 'center',
          }}
        >
          nayaab.app · Bengaluru · Dramatisation
        </div>
      </div>
    </div>
  );
};
