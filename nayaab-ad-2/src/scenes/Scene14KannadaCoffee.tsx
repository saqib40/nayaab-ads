import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

export const Scene14KannadaCoffee: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isSecondHalf = frame >= 34;
  const enter = spring({
    frame: isSecondHalf ? frame - 34 : frame,
    fps,
    config: { damping: 18, stiffness: 200 },
  });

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
            fontSize: 58,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            opacity: enter,
            transform: `scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
          }}
        >
          Fuelled with <span style={{ fontWeight: 600 }}>ಕನ್ನಡ</span> knowledge
        </div>
      ) : (
        <div
          style={{
            fontSize: 58,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            opacity: enter,
            transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`,
          }}
        >
          and ₹400 filter coffee.
        </div>
      )}
    </AbsoluteFill>
  );
};
