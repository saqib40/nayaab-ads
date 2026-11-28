import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

export const Scene02NewLook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const part1Spring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 180 },
  });

  const part2Spring = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const part1Scale = interpolate(part1Spring, [0, 1], [0.92, 1]);
  const shiftLeft = interpolate(part2Spring, [0, 1], [115, 0]);
  const secondOpacity = interpolate(part2Spring, [0, 0.5, 1], [0, 1, 1]);
  const secondClip = interpolate(part2Spring, [0, 1], [100, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.poppy,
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
          transform: `scale(${part1Scale}) translateX(${shiftLeft}px)`,
        }}
      >
        <span
          style={{
            fontSize: 66,
            fontWeight: 500,
            letterSpacing: '-0.025em',
            color: COLORS.white,
            opacity: part1Spring,
          }}
        >
          We refactored
        </span>
        <span
          style={{
            fontSize: 66,
            fontWeight: 500,
            letterSpacing: '-0.025em',
            color: COLORS.white,
            opacity: secondOpacity,
            clipPath: `inset(0 ${secondClip}% 0 0)`,
            display: 'inline-block',
          }}
        >
          our face.
        </span>
      </div>
    </AbsoluteFill>
  );
};
