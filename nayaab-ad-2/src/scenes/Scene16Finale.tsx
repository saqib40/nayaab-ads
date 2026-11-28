import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';
import { NayaabMark } from '../components/NayaabMark';

export const Scene16Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A (0..60): "we're back." (back italicized, Poppy red period)
  if (frame < 60) {
    const enter = spring({ frame, fps, config: { damping: 18, stiffness: 180 } });
    const italicReveal = frame >= 16;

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
            fontSize: 64,
            fontWeight: 500,
            letterSpacing: '-0.025em',
            color: COLORS.black,
            opacity: enter,
            transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`,
          }}
        >
          <span>we&apos;re </span>
          <span style={{ fontStyle: italicReveal ? 'italic' : 'normal' }}>back</span>
          <span style={{ color: COLORS.poppy }}>.</span>
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B (60..147): Nayaab lockup + tagline "Proof that other humans still exist."
  const local = frame - 60;
  const markSpring = spring({ frame: local, fps, config: { damping: 17, stiffness: 165 } });
  const lockupSpring = spring({
    frame: Math.max(0, local - 18),
    fps,
    config: { damping: 18, stiffness: 150 },
  });
  const taglineSpring = spring({
    frame: Math.max(0, local - 36),
    fps,
    config: { damping: 18, stiffness: 140 },
  });

  const markX = interpolate(lockupSpring, [0, 1], [145, 0]);
  const wordClip = interpolate(lockupSpring, [0.1, 1], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
          flexDirection: 'column',
          alignItems: 'center',
          gap: 22,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${0.86 + 0.14 * markSpring})`,
          }}
        >
          <div style={{ transform: `translateX(${markX}px)` }}>
            <NayaabMark size={108} color={COLORS.black} accentColor={COLORS.offWhite} />
          </div>
          <div
            style={{
              overflow: 'hidden',
              clipPath: `inset(0 ${wordClip}% 0 0)`,
            }}
          >
            <span
              style={{
                fontSize: 92,
                fontWeight: 600,
                letterSpacing: '-0.035em',
                color: COLORS.black,
                lineHeight: 1,
              }}
            >
              Nayaab
            </span>
          </div>
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            letterSpacing: '-0.015em',
            color: COLORS.mutedDark,
            opacity: taglineSpring,
            transform: `translateY(${interpolate(taglineSpring, [0, 1], [10, 0])}px)`,
          }}
        >
          Proof that other humans still exist.
        </div>
      </div>
    </AbsoluteFill>
  );
};
