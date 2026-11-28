import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

const PALETTE = [COLORS.sand, COLORS.sand, COLORS.sand, COLORS.white, COLORS.poppy, COLORS.skyBlue];

type TileType = 'circle' | 'half-left' | 'half-right' | 'half-top' | 'half-bottom' | 'bowtie' | 'double-half';

function getTileSpec(row: number, col: number, phase: number): { type: TileType; color: string } {
  const seed = (row * 13 + col * 7 + phase * 3) % 19;
  const colorSeed = (row * 11 + col * 5 + phase * 2) % PALETTE.length;

  // Center rows start solid sand/poppy/skyBlue circles, then morph into geometric cut shapes
  if (phase === 0) {
    if (row < 3 && col >= 5) {
      return { type: 'circle', color: (row + col) % 3 === 0 ? COLORS.skyBlue : COLORS.poppy };
    }
    if (row === 0 && col === 6) return { type: 'circle', color: COLORS.white };
    return { type: 'circle', color: COLORS.sand };
  }

  const types: TileType[] = [
    'circle',
    'circle',
    'circle',
    'half-left',
    'half-right',
    'half-top',
    'half-bottom',
    'bowtie',
    'double-half',
  ];
  const type = seed < 11 ? 'circle' : types[seed % types.length];
  const color = seed < 8 ? COLORS.sand : PALETTE[colorSeed];
  return { type, color };
}

const MosaicTile: React.FC<{ type: TileType; color: string; size: number }> = ({ type, color, size }) => {
  const r = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {type === 'circle' && <circle cx={r} cy={r} r={r - 3} fill={color} />}
      {type === 'half-left' && (
        <path d={`M ${r},3 A ${r - 3},${r - 3} 0 0,0 ${r},${size - 3} Z`} fill={color} />
      )}
      {type === 'half-right' && (
        <path d={`M ${r},3 A ${r - 3},${r - 3} 0 0,1 ${r},${size - 3} Z`} fill={color} />
      )}
      {type === 'half-top' && (
        <path d={`M 3,${r} A ${r - 3},${r - 3} 0 0,1 ${size - 3},${r} Z`} fill={color} />
      )}
      {type === 'half-bottom' && (
        <path d={`M 3,${r} A ${r - 3},${r - 3} 0 0,0 ${size - 3},${r} Z`} fill={color} />
      )}
      {type === 'bowtie' && (
        <>
          <path d={`M 3,3 A ${r - 3},${r - 3} 0 0,1 3,${size - 3} Z`} fill={color} />
          <path d={`M ${size - 3},3 A ${r - 3},${r - 3} 0 0,0 ${size - 3},${size - 3} Z`} fill={color} />
        </>
      )}
      {type === 'double-half' && (
        <>
          <path d={`M ${r},3 A ${r - 3},${r - 3} 0 0,0 ${r},${size - 3} Z`} fill={color} />
          <path d={`M ${size - 3},3 A ${r - 3},${r - 3} 0 0,0 ${size - 3},${size - 3} Z`} fill={color} />
        </>
      )}
    </svg>
  );
};

export const Scene09TableClaim: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A (0..65): "Every table you claim" + Poppy red dot
  if (frame < 65) {
    const p1 = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
    const dotP = spring({ frame: Math.max(0, frame - 22), fps, config: { damping: 14, stiffness: 200 } });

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
            gap: 24,
            opacity: p1,
            transform: `translateY(${interpolate(p1, [0, 1], [18, 0])}px)`,
          }}
        >
          <span
            style={{
              fontSize: 58,
              fontWeight: 500,
              letterSpacing: '-0.025em',
              color: COLORS.white,
            }}
          >
            Every table you claim
          </span>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: COLORS.poppy,
              transform: `scale(${dotP})`,
            }}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B (65..137): Left text + 8x8 animated mosaic + Right text
  const local = frame - 65;
  const enter = spring({ frame: local, fps, config: { damping: 18, stiffness: 170 } });
  const phase = local < 18 ? 0 : local < 38 ? 1 : local < 56 ? 2 : 3;
  const tileSize = 94;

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
          gap: 72,
          opacity: enter,
        }}
      >
        <div
          style={{
            width: 420,
            textAlign: 'right',
            fontSize: 38,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.white,
            lineHeight: 1.25,
          }}
        >
          is one less Friday spent
        </div>

        <div
          style={{
            width: tileSize * 8,
            height: tileSize * 8,
            display: 'grid',
            gridTemplateColumns: `repeat(8, ${tileSize}px)`,
            gridTemplateRows: `repeat(8, ${tileSize}px)`,
            transform: `scale(${interpolate(enter, [0, 1], [0.88, 1])})`,
          }}
        >
          {Array.from({ length: 64 }).map((_, idx) => {
            const row = Math.floor(idx / 8);
            const col = idx % 8;
            const spec = getTileSpec(row, col, phase);
            return <MosaicTile key={idx} type={spec.type} color={spec.color} size={tileSize} />;
          })}
        </div>

        <div
          style={{
            width: 420,
            textAlign: 'left',
            fontSize: 38,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.white,
            lineHeight: 1.25,
          }}
        >
          explaining your startup
          <br />
          to a golden retriever.
        </div>
      </div>
    </AbsoluteFill>
  );
};
