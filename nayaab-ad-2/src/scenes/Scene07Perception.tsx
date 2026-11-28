import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

export const Scene07Perception: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A: 0..68 -> "This is perception"
  // Phase B: 68..136 -> 4x4 grid with Poppy diagonal
  // Phase C: 136..171 -> Black screen right-aligned "outside a Swiggy order history."

  if (frame < 68) {
    const enter = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
    const spread = interpolate(frame, [0, 68], [0, 14]);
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
            gap: 14 + spread * 0.4,
            fontSize: 48,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            opacity: enter,
            transform: `scale(${interpolate(enter, [0, 1], [0.94, 1])})`,
          }}
        >
          <span>This</span>
          <span>is</span>
          <span>perception</span>
        </div>
      </AbsoluteFill>
    );
  }

  if (frame < 136) {
    const local = frame - 68;
    const gridSpring = spring({
      frame: local,
      fps,
      config: { damping: 16, stiffness: 180 },
    });

    const cellSize = 112;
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
            transform: `scale(${interpolate(gridSpring, [0, 1], [0.18, 1])})`,
            opacity: interpolate(gridSpring, [0, 0.2, 1], [0, 1, 1]),
          }}
        >
          {Array.from({ length: 16 }).map((_, idx) => {
            const row = Math.floor(idx / 4);
            const col = idx % 4;
            const isDiag = row + col === 3;
            const diagOrder = 3 - row; // 0 (bottom-left) -> 3 (top-right)
            const redStart = 18 + diagOrder * 10;
            const isRed = isDiag && local >= redStart;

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
                    width: cellSize - 2,
                    height: cellSize - 2,
                    borderRadius: '50%',
                    backgroundColor: isRed ? COLORS.poppy : COLORS.offWhite,
                    transform: isRed ? 'scale(1.02)' : 'scale(1)',
                  }}
                />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  const localC = frame - 136;
  const enterC = spring({ frame: localC, fps, config: { damping: 18, stiffness: 200 } });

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
          fontSize: 48,
          fontWeight: 500,
          letterSpacing: '-0.02em',
          color: COLORS.white,
          opacity: enterC,
          transform: `translateX(${interpolate(enterC, [0, 1], [36, 0])}px)`,
        }}
      >
        outside a Swiggy order history.
      </div>
    </AbsoluteFill>
  );
};
