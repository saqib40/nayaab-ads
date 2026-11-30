import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

const WORDS = ['Consciousness', 'requires', 'witnesses.'];

export const Scene06Witnesses: React.FC = () => {
  const frame = useCurrentFrame();

  // Sequential word-by-word reveal matching trans_sheet_1 row 5 ("Build" -> "Build better," -> "Build better, grow beyond")
  const w1 = prog(frame, 0.05, 0.45, EASE_SWISS);
  const w2 = prog(frame, 0.45, 0.85, EASE_SWISS);
  const w3 = prog(frame, 0.95, 1.4, EASE_SWISS);
  const progressList = [w1, w2, w3];

  // Center shift as words appear
  const shiftX = interpolate(w2, [0, 1], [120, 0]) + interpolate(w3, [0, 1], [150, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.pureBlack,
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
        {WORDS.map((word, idx) => {
          const p = progressList[idx];
          return (
            <span
              key={word}
              style={{
                fontSize: 64,
                fontWeight: 500,
                letterSpacing: '-0.025em',
                color: COLORS.white,
                opacity: interpolate(p, [0, 0.35, 1], [0, 1, 1]),
                transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
                display: 'inline-block',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
