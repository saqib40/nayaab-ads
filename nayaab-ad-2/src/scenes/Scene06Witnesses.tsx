import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

export const Scene06Witnesses: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const p2 = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const shiftX = interpolate(p2, [0, 1], [180, 0]);
  const clipRight = interpolate(p2, [0, 1], [100, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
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
          transform: `translateX(${shiftX}px)`,
        }}
      >
        <span
          style={{
            fontSize: 64,
            fontWeight: 500,
            letterSpacing: '-0.025em',
            color: COLORS.white,
            opacity: p1,
          }}
        >
          Consciousness
        </span>
        <span
          style={{
            fontSize: 64,
            fontWeight: 500,
            letterSpacing: '-0.025em',
            color: COLORS.white,
            opacity: interpolate(p2, [0, 0.4, 1], [0, 1, 1]),
            clipPath: `inset(0 ${clipRight}% 0 0)`,
            display: 'inline-block',
          }}
        >
          requires witnesses.
        </span>
      </div>
    </AbsoluteFill>
  );
};
