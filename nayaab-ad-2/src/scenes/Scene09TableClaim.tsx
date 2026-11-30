import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_IN_OUT, EASE_POP, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

type TileKind = 'circle' | 'split-h' | 'split-v' | 'bowtie' | 'half-right' | 'half-left';

interface TileTarget {
  kind: TileKind;
  color: string;
  secondaryColor?: string;
}

// Curated mosaic layout modeled closely after sec22_26.png
function getTargetTile(row: number, col: number): TileTarget {
  const key = `${row},${col}`;
  const specials: Record<string, TileTarget> = {
    '0,2': { kind: 'split-v', color: COLORS.sand },
    '0,6': { kind: 'circle', color: COLORS.white },
    '0,7': { kind: 'circle', color: COLORS.poppy },
    '1,0': { kind: 'circle', color: COLORS.white },
    '1,2': { kind: 'split-v', color: COLORS.sand },
    '1,6': { kind: 'circle', color: COLORS.poppy },
    '2,0': { kind: 'circle', color: COLORS.poppy },
    '2,2': { kind: 'split-v', color: COLORS.sand },
    '2,3': { kind: 'circle', color: COLORS.skyBlue },
    '3,0': { kind: 'split-v', color: COLORS.sand },
    '3,2': { kind: 'circle', color: COLORS.poppy },
    '3,4': { kind: 'half-right', color: COLORS.white },
    '3,5': { kind: 'circle', color: COLORS.sand },
    '3,6': { kind: 'bowtie', color: COLORS.white },
    '4,6': { kind: 'circle', color: COLORS.white },
    '5,0': { kind: 'half-left', color: COLORS.poppy },
    '5,2': { kind: 'split-h', color: COLORS.sand },
    '5,3': { kind: 'circle', color: COLORS.white },
    '5,4': { kind: 'circle', color: COLORS.poppy },
    '5,5': { kind: 'split-v', color: COLORS.sand },
    '5,7': { kind: 'circle', color: COLORS.skyBlue },
    '6,0': { kind: 'circle', color: COLORS.skyBlue },
    '6,2': { kind: 'split-h', color: COLORS.poppy },
    '6,7': { kind: 'circle', color: COLORS.poppy },
    '7,3': { kind: 'circle', color: COLORS.skyBlue },
    '7,4': { kind: 'bowtie', color: COLORS.sand },
    '7,6': { kind: 'half-right', color: COLORS.poppy },
    '7,7': { kind: 'circle', color: COLORS.white },
  };
  return specials[key] ?? { kind: 'circle', color: COLORS.sand };
}

export const Scene09TableClaim: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase A (0..130f / 21.03s..23.20s): "Every table you claim ●" matching sec22_26.png row 1-2
  if (frame < 130) {
    const words = ['Every', 'table', 'you', 'claim'];
    const dotPop = prog(frame, 0.72, 1.15, EASE_POP);
    const dotY = interpolate(prog(frame, 0.8, 1.35, EASE_IN_OUT), [0, 1], [-18, 0]);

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
            alignItems: 'center',
            gap: 14,
          }}
        >
          {words.map((w, idx) => {
            const p = prog(frame, idx * 0.14, idx * 0.14 + 0.3, EASE_SWISS);
            return (
              <span
                key={w}
                style={{
                  fontSize: 48,
                  fontWeight: 500,
                  letterSpacing: '-0.02em',
                  color: COLORS.white,
                  opacity: interpolate(p, [0, 0.3, 1], [0, 1, 1]),
                  transform: `translateY(${interpolate(p, [0, 1], [10, 0])}px)`,
                  display: 'inline-block',
                }}
              >
                {w}
              </span>
            );
          })}
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              backgroundColor: COLORS.poppy,
              marginLeft: 6,
              transform: `translateY(${dotY}px) scale(${dotPop})`,
            }}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B (130..274f / 23.20s..25.60s): Exact diagonal wave ripple from top-right (0,7) -> bottom-left!
  const local = frame - 130;
  const gridEnter = prog(local, 0, 0.25, EASE_SWISS);
  // Top-right Poppy dot drops from above into (0,7) over 0..0.28s
  const triggerDrop = prog(local, 0, 0.28, EASE_IN_OUT);
  // Diagonal wave sweeps d = row + (7 - col) from 0..14 over 0.20s..1.15s
  const waveFront = interpolate(prog(local, 0.18, 1.25, EASE_IN_OUT), [0, 1], [-0.5, 18.5]);
  // Secondary gentle shutter motion after settle (1.1s..2.4s)
  const shutterPhase = prog(local, 1.05, 2.35, EASE_IN_OUT);

  const tileSize = 90;
  const r = tileSize / 2;

  const leftWords = ['is', 'one', 'less', 'Friday', 'spent'];
  const rightLine1 = ['explaining', 'your', 'startup'];
  const rightLine2 = ['to', 'a', 'golden', 'retriever.'];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: FONT_FAMILY,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 68 }}>
        <div
          style={{
            width: 400,
            display: 'flex',
            justifyContent: 'flex-end',
            flexWrap: 'wrap',
            gap: '0 9px',
            fontSize: 32,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.white,
            lineHeight: 1.28,
          }}
        >
          {leftWords.map((w, idx) => {
            const p = prog(local, idx * 0.08, idx * 0.08 + 0.24, EASE_SWISS);
            return (
              <span key={w} style={{ opacity: p }}>
                {w}
              </span>
            );
          })}
        </div>

        <div
          style={{
            position: 'relative',
            width: tileSize * 8,
            height: tileSize * 8,
            display: 'grid',
            gridTemplateColumns: `repeat(8, ${tileSize}px)`,
            gridTemplateRows: `repeat(8, ${tileSize}px)`,
            opacity: gridEnter,
          }}
        >
          {Array.from({ length: 64 }).map((_, idx) => {
            const row = Math.floor(idx / 8);
            const col = idx % 8;
            const d = row + (7 - col); // 0 at top-right (0,7) -> 14 at bottom-left (7,0)
            const delta = waveFront - d;
            const target = getTargetTile(row, col);

            // Color progression across the wave: Sand -> Poppy -> Sky Blue -> Target!
            let fillColor: string = COLORS.sand;
            if (row === 0 && col === 7) {
              fillColor = COLORS.poppy;
            } else if (delta >= 0 && delta < 1.8) {
              fillColor = COLORS.poppy;
            } else if (delta >= 1.8 && delta < 3.6) {
              fillColor = COLORS.skyBlue;
            } else if (delta >= 3.6) {
              fillColor = target.color;
            }

            const settleT = Math.max(0, Math.min(1, (delta - 3.0) / 1.4));
            const topRightDropY = row === 0 && col === 7 ? interpolate(triggerDrop, [0, 1], [-88, 0]) : 0;
            const shutterSlide = settleT * (0.65 + 0.35 * Math.sin(shutterPhase * Math.PI + row * 0.4));

            return (
              <svg
                key={idx}
                width={tileSize}
                height={tileSize}
                viewBox={`0 0 ${tileSize} ${tileSize}`}
                style={{
                  overflow: 'visible',
                  transform: `translateY(${topRightDropY}px)`,
                }}
              >
                {target.kind === 'circle' || settleT < 0.1 ? (
                  <circle cx={r} cy={r} r={r - 3} fill={fillColor} />
                ) : target.kind === 'half-left' ? (
                  <path d={`M ${r},3 A ${r - 3},${r - 3} 0 0,0 ${r},${tileSize - 3} Z`} fill={fillColor} />
                ) : target.kind === 'half-right' ? (
                  <path d={`M ${r},3 A ${r - 3},${r - 3} 0 0,1 ${r},${tileSize - 3} Z`} fill={fillColor} />
                ) : target.kind === 'bowtie' ? (
                  <>
                    <path
                      d={`M ${3 + (1 - settleT) * 14},3 A ${r - 3},${r - 3} 0 0,1 ${3 + (1 - settleT) * 14},${
                        tileSize - 3
                      } Z`}
                      fill={fillColor}
                    />
                    <path
                      d={`M ${tileSize - 3 - (1 - settleT) * 14},3 A ${r - 3},${r - 3} 0 0,0 ${
                        tileSize - 3 - (1 - settleT) * 14
                      },${tileSize - 3} Z`}
                      fill={fillColor}
                    />
                  </>
                ) : target.kind === 'split-h' ? (
                  <>
                    <path
                      d={`M ${r},3 A ${r - 3},${r - 3} 0 0,0 ${r},${tileSize - 3} Z`}
                      fill={fillColor}
                      transform={`translate(${-shutterSlide * 8}, 0)`}
                    />
                    <path
                      d={`M ${r},3 A ${r - 3},${r - 3} 0 0,1 ${r},${tileSize - 3} Z`}
                      fill={fillColor}
                      transform={`translate(${shutterSlide * 8}, 0)`}
                    />
                  </>
                ) : (
                  <>
                    <path
                      d={`M 3,${r} A ${r - 3},${r - 3} 0 0,1 ${tileSize - 3},${r} Z`}
                      fill={fillColor}
                      transform={`translate(0, ${-shutterSlide * 8})`}
                    />
                    <path
                      d={`M 3,${r} A ${r - 3},${r - 3} 0 0,0 ${tileSize - 3},${r} Z`}
                      fill={fillColor}
                      transform={`translate(0, ${shutterSlide * 8})`}
                    />
                  </>
                )}
              </svg>
            );
          })}
        </div>

        <div
          style={{
            width: 400,
            fontSize: 32,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.white,
            lineHeight: 1.28,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 9px' }}>
            {rightLine1.map((w, idx) => (
              <span key={w} style={{ opacity: prog(local, 0.38 + idx * 0.1, 0.62 + idx * 0.1, EASE_SWISS) }}>
                {w}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 9px' }}>
            {rightLine2.map((w, idx) => (
              <span key={w} style={{ opacity: prog(local, 0.68 + idx * 0.08, 0.92 + idx * 0.08, EASE_SWISS) }}>
                {w}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
