import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_IN_OUT, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

export const Scene02NewLook: React.FC = () => {
  const frame = useCurrentFrame();

  const p1 = prog(frame, 0.05, 0.5, EASE_SWISS);
  const p2 = prog(frame, 0.85, 1.5, EASE_IN_OUT);
  const gridHint = prog(frame, 1.65, 2.26, EASE_SWISS);

  const shiftLeft = interpolate(p2, [0, 1], [115, 0]);
  const secondClip = interpolate(p2, [0.1, 1], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.poppy,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: gridHint * 0.25,
          pointerEvents: 'none',
        }}
      >
        <div style={{ position: 'absolute', left: 0, right: 0, top: 340, height: 1, backgroundColor: COLORS.white }} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 340, height: 1, backgroundColor: COLORS.white }} />
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: 640, width: 1, backgroundColor: COLORS.white }} />
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 18,
          transform: `scale(${interpolate(p1, [0, 1], [0.92, 1])}) translateX(${shiftLeft}px)`,
        }}
      >
        <span
          style={{
            fontSize: 66,
            fontWeight: 500,
            letterSpacing: '-0.025em',
            color: COLORS.white,
            opacity: interpolate(p1, [0, 0.3, 1], [0, 1, 1]),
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
            opacity: interpolate(p2, [0, 0.4, 1], [0, 1, 1]),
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
