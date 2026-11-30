import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_EXPO_OUT, EASE_IN_OUT, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

export const Scene07Perception: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < 120) {
    const w1 = prog(frame, 0.05, 0.35, EASE_SWISS);
    const w2 = prog(frame, 0.3, 0.6, EASE_SWISS);
    const w3 = prog(frame, 0.55, 0.9, EASE_SWISS);
    const shrink = prog(frame, 1.55, 1.98, EASE_IN_OUT);
    const wordPs = [w1, w2, w3];
    const words = ['This', 'is', 'perception'];

    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.sandLight,
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: FONT_FAMILY,
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: interpolate(shrink, [0, 1], [16, 2]),
            fontSize: 48,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            opacity: 1 - shrink,
            transform: `scale(${interpolate(shrink, [0, 1], [1, 0.06])})`,
          }}
        >
          {words.map((w, idx) => (
            <span
              key={w}
              style={{
                opacity: interpolate(wordPs[idx], [0, 0.3, 1], [0, 1, 1]),
                transform: `translateY(${interpolate(wordPs[idx], [0, 1], [12, 0])}px)`,
                display: 'inline-block',
              }}
            >
              {w}
            </span>
          ))}
        </div>
      </AbsoluteFill>
    );
  }

  if (frame < 272) {
    const local = frame - 120;
    const gridScale = prog(local, 0, 0.55, EASE_EXPO_OUT);
    const circleExpand = prog(local, 0.4, 1.0, EASE_SWISS);
    const cellSize = 114;
    const gridSize = cellSize * 4;

    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.sandLight,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: gridSize,
            height: gridSize,
            backgroundColor: COLORS.black,
            display: 'grid',
            gridTemplateColumns: `repeat(4, ${cellSize}px)`,
            gridTemplateRows: `repeat(4, ${cellSize}px)`,
            transform: `scale(${interpolate(gridScale, [0, 1], [0.08, 1])})`,
          }}
        >
          {Array.from({ length: 16 }).map((_, idx) => {
            const row = Math.floor(idx / 4);
            const col = idx % 4;
            const isDiag = row + col === 3;
            const diagOrder = 3 - row;
            const diagProgress = prog(local, 0.85 + diagOrder * 0.25, 1.05 + diagOrder * 0.25, EASE_SWISS);
            const circleSize = interpolate(circleExpand, [0, 1], [0, cellSize - 2]);

            return (
              <div
                key={idx}
                style={{
                  width: cellSize,
                  height: cellSize,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    width: circleSize,
                    height: circleSize,
                    borderRadius: '50%',
                    backgroundColor: isDiag && diagProgress > 0.3 ? COLORS.poppy : COLORS.offWhite,
                  }}
                />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  const localC = frame - 272;
  const wordsC = ['outside', 'a', 'Swiggy', 'order', 'history.'];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingRight: 130,
        fontFamily: FONT_FAMILY,
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: 14,
          fontSize: 48,
          fontWeight: 500,
          letterSpacing: '-0.02em',
          color: COLORS.white,
        }}
      >
        {wordsC.map((word, idx) => {
          const p = prog(localC, idx * 0.14, idx * 0.14 + 0.28, EASE_SWISS);
          return (
            <span
              key={word}
              style={{
                opacity: interpolate(p, [0, 0.3, 1], [0, 1, 1]),
                transform: `translateY(${interpolate(p, [0, 1], [10, 0])}px)`,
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
