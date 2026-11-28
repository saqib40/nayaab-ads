import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

const PARADE_ITEMS: { type: 'circle' | 'half-left' | 'half-right' | 'bowtie' | 'small'; color: string; size: number }[] = [
  { type: 'circle', color: COLORS.poppy, size: 220 },
  { type: 'half-right', color: COLORS.white, size: 220 },
  { type: 'bowtie', color: COLORS.skyBlue, size: 220 },
  { type: 'circle', color: COLORS.black, size: 170 },
  { type: 'half-left', color: COLORS.poppy, size: 220 },
  { type: 'circle', color: COLORS.skyBlue, size: 240 },
  { type: 'half-right', color: COLORS.black, size: 220 },
  { type: 'small', color: COLORS.white, size: 90 },
  { type: 'circle', color: COLORS.poppy, size: 280 },
  { type: 'half-left', color: COLORS.white, size: 220 },
  { type: 'bowtie', color: COLORS.black, size: 220 },
  { type: 'circle', color: COLORS.skyBlue, size: 240 },
  { type: 'half-right', color: COLORS.poppy, size: 220 },
  { type: 'circle', color: COLORS.white, size: 190 },
];

export const Scene10ZeroAlgorithms: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A (0..50): Dot matrix waveform + "Zero algorithms ●"
  if (frame < 50) {
    const cols = 38;
    const rows = 20;
    const cellW = 50;
    const cellH = 54;
    const waveX = interpolate(frame, [0, 50], [10, 28]);
    const enter = spring({ frame, fps, config: { damping: 18, stiffness: 180 } });

    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.black,
          fontFamily: FONT_FAMILY,
          overflow: 'hidden',
        }}
      >
        {/* Background dot field */}
        {Array.from({ length: rows }).map((_, r) => {
          // Leave central horizontal band clear for text
          if (r >= 8 && r <= 11) return null;
          return Array.from({ length: cols }).map((__, c) => {
            const distToCenterY = Math.abs(r - 9.5);
            const distToWave = Math.abs(c - waveX);
            const inAperture = distToWave + distToCenterY * 1.1 < 7.2;

            return (
              <div
                key={`${r}-${c}`}
                style={{
                  position: 'absolute',
                  left: c * cellW + 18,
                  top: r * cellH + 14,
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  backgroundColor: inAperture ? COLORS.white : '#3B3B3B',
                }}
              />
            );
          });
        })}

        {/* Center-left text + Poppy red dot */}
        <div
          style={{
            position: 'absolute',
            left: 110,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: 64,
            opacity: enter,
          }}
        >
          <span
            style={{
              fontSize: 54,
              fontWeight: 500,
              letterSpacing: '-0.02em',
              color: COLORS.white,
            }}
          >
            Zero algorithms
          </span>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: '50%',
              backgroundColor: COLORS.poppy,
              transform: `scale(${enter})`,
            }}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B (50..135): Sand background, horizontal white ticker + kinetic geometric parade
  const local = frame - 50;
  const tickerX = interpolate(local, [0, 85], [380, -1450]);
  const paradeX = interpolate(local, [0, 85], [-160, -1080]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.sand,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      {/* Top kinetic ticker */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 0,
          whiteSpace: 'nowrap',
          fontSize: 132,
          fontWeight: 400,
          letterSpacing: '-0.03em',
          color: COLORS.white,
          transform: `translateX(${tickerX}px)`,
        }}
      >
        pretending to understand your soul. &nbsp; pretending to understand your soul.
      </div>

      {/* Bottom geometric shape parade */}
      <div
        style={{
          position: 'absolute',
          bottom: 120,
          left: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          transform: `translateX(${paradeX}px)`,
        }}
      >
        {PARADE_ITEMS.map((item, idx) => {
          const s = item.size;
          const r = s / 2;
          return (
            <svg key={idx} width={s} height={280} viewBox={`0 0 ${s} 280`} style={{ flexShrink: 0 }}>
              <g transform={`translate(0, ${(280 - s) / 2})`}>
                {(item.type === 'circle' || item.type === 'small') && (
                  <circle cx={r} cy={r} r={r} fill={item.color} />
                )}
                {item.type === 'half-left' && (
                  <path d={`M ${r},0 A ${r},${r} 0 0,0 ${r},${s} Z`} fill={item.color} />
                )}
                {item.type === 'half-right' && (
                  <path d={`M ${r},0 A ${r},${r} 0 0,1 ${r},${s} Z`} fill={item.color} />
                )}
                {item.type === 'bowtie' && (
                  <>
                    <path d={`M 0,0 A ${r},${r} 0 0,1 0,${s} Z`} fill={item.color} />
                    <path d={`M ${s},0 A ${r},${r} 0 0,0 ${s},${s} Z`} fill={item.color} />
                  </>
                )}
              </g>
            </svg>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
