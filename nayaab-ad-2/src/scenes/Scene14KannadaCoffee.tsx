import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

export const Scene14KannadaCoffee: React.FC = () => {
  const frame = useCurrentFrame();

  const isSecondHalf = frame >= 67;
  const enter = isSecondHalf
    ? prog(frame, 67 / 60, 67 / 60 + 0.4, EASE_SWISS)
    : prog(frame, 0, 0.4, EASE_SWISS);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.sand,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: FONT_FAMILY,
      }}
    >
      {!isSecondHalf ? (
        <div
          style={{
            fontSize: 54,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            opacity: interpolate(enter, [0, 0.3, 1], [0, 1, 1]),
            transform: `scale(${interpolate(enter, [0, 1], [0.96, 1])})`,
          }}
        >
          Fuelled with <span style={{ fontWeight: 600 }}>ಕನ್ನಡ</span> knowledge
        </div>
      ) : (
        <div
          style={{
            fontSize: 54,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            opacity: interpolate(enter, [0, 0.3, 1], [0, 1, 1]),
            transform: `translateY(${interpolate(enter, [0, 1], [10, 0])}px)`,
          }}
        >
          and ₹400 filter coffee.
        </div>
      )}
    </AbsoluteFill>
  );
};
