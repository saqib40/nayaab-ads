import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_IN_OUT, EASE_SWISS, FONT_FAMILY, prog } from '../theme';
import { NayaabMark } from '../components/NayaabMark';

export const Scene01LogoIntro: React.FC = () => {
  const frame = useCurrentFrame();

  // Compact minimal mark enters centered, then slides left as "Nayaab" wipes in
  const enter = prog(frame, 0.15, 0.75, EASE_SWISS);
  const lockup = prog(frame, 0.9, 1.85, EASE_IN_OUT);

  const markShiftX = interpolate(lockup, [0, 1], [108, 0]);
  const wordClip = interpolate(lockup, [0.15, 1], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wordSlide = interpolate(lockup, [0, 1], [-18, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.offWhite,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: FONT_FAMILY,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 18,
          opacity: interpolate(enter, [0, 0.25, 1], [0, 1, 1]),
          transform: `scale(${interpolate(enter, [0, 1], [0.85, 1])})`,
        }}
      >
        <div style={{ transform: `translateX(${markShiftX}px)` }}>
          <NayaabMark fontSize={54} color={COLORS.black} />
        </div>
        <div
          style={{
            overflow: 'hidden',
            clipPath: `inset(0 ${wordClip}% 0 0)`,
            transform: `translateX(${wordSlide}px)`,
          }}
        >
          <span
            style={{
              fontSize: 56,
              fontWeight: 600,
              letterSpacing: '-0.035em',
              color: COLORS.black,
              lineHeight: 1,
              display: 'inline-block',
            }}
          >
            Nayaab
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
