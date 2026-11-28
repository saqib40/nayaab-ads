import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';
import { NayaabMark } from '../components/NayaabMark';

export const Scene01LogoIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..22): Bold N mark drops in cleanly
  const markScale = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  // Phase 2 (22..52): Mark shifts left while dots pop and "Nayaab" reveals
  const lockupProgress = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 18, stiffness: 140 },
  });

  const dotsProgress = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  const markTranslateX = interpolate(lockupProgress, [0, 1], [150, 0]);
  const textClip = interpolate(lockupProgress, [0.1, 1], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textTranslateX = interpolate(lockupProgress, [0, 1], [-24, 0]);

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
          alignItems: 'center',
          gap: 24,
          transform: `scale(${0.85 + 0.15 * markScale})`,
        }}
      >
        <div style={{ transform: `translateX(${markTranslateX}px)` }}>
          <NayaabMark size={112} color={COLORS.black} dotsProgress={dotsProgress} />
        </div>
        <div
          style={{
            overflow: 'hidden',
            clipPath: `inset(0 ${textClip}% 0 0)`,
            transform: `translateX(${textTranslateX}px)`,
          }}
        >
          <span
            style={{
              fontSize: 92,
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
