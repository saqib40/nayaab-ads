import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_IN_OUT, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

type RibbonType = 'circle' | 'half-left' | 'half-right' | 'bowtie' | 'split-open' | 'small';

interface RibbonItem {
  type: RibbonType;
  color: string;
  secondary?: string;
  size: number;
  morphSpeed: number;
}

const RIBBON: RibbonItem[] = [
  { type: 'bowtie', color: COLORS.white, size: 220, morphSpeed: 1 },
  { type: 'split-open', color: COLORS.poppy, secondary: COLORS.skyBlue, size: 220, morphSpeed: 1.2 },
  { type: 'circle', color: COLORS.skyBlue, size: 220, morphSpeed: 0 },
  { type: 'half-left', color: COLORS.black, size: 220, morphSpeed: 0.8 },
  { type: 'small', color: COLORS.poppy, size: 100, morphSpeed: 0 },
  { type: 'circle', color: COLORS.white, size: 210, morphSpeed: 0 },
  { type: 'bowtie', color: COLORS.black, size: 220, morphSpeed: 1.1 },
  { type: 'small', color: COLORS.skyBlue, size: 88, morphSpeed: 0 },
  { type: 'circle', color: COLORS.poppy, size: 250, morphSpeed: 0 },
  { type: 'half-right', color: COLORS.white, size: 220, morphSpeed: 0.9 },
  { type: 'split-open', color: COLORS.skyBlue, secondary: COLORS.white, size: 220, morphSpeed: 1.0 },
  { type: 'circle', color: COLORS.black, size: 210, morphSpeed: 0 },
  { type: 'bowtie', color: COLORS.poppy, size: 220, morphSpeed: 1.3 },
  { type: 'circle', color: COLORS.skyBlue, size: 230, morphSpeed: 0 },
  { type: 'half-left', color: COLORS.white, size: 220, morphSpeed: 0.8 },
  { type: 'circle', color: COLORS.poppy, size: 240, morphSpeed: 0 },
];

export const Scene10ZeroAlgorithms: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase A (0..100f / 25.60s..27.27s): Dense 64x36 dot grid + elliptical white eye-wave matching sec26_30 row 1-2!
  if (frame < 100) {
    const cols = 64;
    const rows = 36;
    const cellW = 30;
    const cellH = 30;

    // Outer grey field expands smoothly from center over 0..0.55s
    const fieldRadius = interpolate(prog(frame, 0, 0.55, EASE_SWISS), [0, 1], [2, 44]);
    // White elliptical eye aperture expands around Poppy dot (col=39, row=17.5) over 0.5s..1.65s
    const eyeRadius = interpolate(prog(frame, 0.5, 1.65, EASE_IN_OUT), [0, 1], [0.2, 11.5]);

    const w1 = prog(frame, 0.04, 0.32, EASE_SWISS);
    const w2 = prog(frame, 0.25, 0.58, EASE_SWISS);
    const dotPop = prog(frame, 0.45, 0.85, EASE_SWISS);

    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.black,
          fontFamily: FONT_FAMILY,
          overflow: 'hidden',
        }}
      >
        {Array.from({ length: rows }).map((_, r) => {
          // Clean narrow horizontal band across middle for text
          if (r >= 16 && r <= 19) return null;
          return Array.from({ length: cols }).map((__, c) => {
            const distFromCenter = Math.hypot((c - 32) * 0.72, r - 17.5);
            if (distFromCenter > fieldRadius) return null;

            const eyeDist = Math.hypot((c - 37) * 0.55, (r - 17.5) * 1.15);
            const inEye = eyeDist < eyeRadius;
            const eyeGlow = Math.max(0, Math.min(1, 1 - (eyeDist - eyeRadius * 0.75) / 1.5));

            const dotSize = 8.5 + eyeGlow * 2.5;
            const alpha = inEye ? 0.95 : 0.26;

            return (
              <div
                key={`${r}-${c}`}
                style={{
                  position: 'absolute',
                  left: c * cellW + 10 - (dotSize - 9) / 2,
                  top: r * cellH + 8 - (dotSize - 9) / 2,
                  width: dotSize,
                  height: dotSize,
                  borderRadius: '50%',
                  backgroundColor: `rgba(255,255,255,${alpha.toFixed(2)})`,
                }}
              />
            );
          });
        })}

        <div
          style={{
            position: 'absolute',
            left: 110,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <span style={{ fontSize: 40, fontWeight: 500, letterSpacing: '-0.02em', color: COLORS.white, opacity: w1 }}>
            Zero
          </span>
          <span style={{ fontSize: 40, fontWeight: 500, letterSpacing: '-0.02em', color: COLORS.white, opacity: w2 }}>
            algorithms
          </span>
          <div
            style={{
              width: 34,
              height: 34,
              marginLeft: 140,
              borderRadius: '50%',
              backgroundColor: COLORS.poppy,
              transform: `scale(${dotPop})`,
            }}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B (100..270f / 27.27s..30.10s): Exact sec26_30 rows 2-5 recreation!
  // Repeating white kinetic ticker above actively morphing horizontal geometric ribbon!
  const local = frame - 100;
  const tickerText = 'pretending to understand your soul.   ';
  const charReveal = Math.min(
    tickerText.length * 3,
    Math.floor(prog(local, 0, 1.3, EASE_SWISS) * tickerText.length * 2.4) + 14
  );
  const tickerX = interpolate(local, [0, 170], [420, -1650]);
  const ribbonX = interpolate(local, [0, 170], [-80, -1420]);
  const fullRibbon = [...RIBBON, ...RIBBON];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.sand,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      {/* Top kinetic repeating white ticker */}
      <div
        style={{
          position: 'absolute',
          top: 310,
          left: 0,
          whiteSpace: 'nowrap',
          fontSize: 112,
          fontWeight: 400,
          letterSpacing: '-0.03em',
          color: COLORS.white,
          transform: `translateX(${tickerX}px)`,
        }}
      >
        {(tickerText + tickerText + tickerText).slice(0, charReveal)}
      </div>

      {/* Bottom morphing shape chain matching sec26_30 rows 2-5 */}
      <div
        style={{
          position: 'absolute',
          top: 475,
          left: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          transform: `translateX(${ribbonX}px)`,
        }}
      >
        {fullRibbon.map((item, idx) => {
          const s = item.size;
          const r = s / 2;
          const phase = (local / 60) * Math.PI * 1.1 * item.morphSpeed + idx * 0.65;
          const splitAmt = (Math.sin(phase) * 0.5 + 0.5) * 26;

          return (
            <svg key={idx} width={s} height={260} viewBox={`0 0 ${s} 260`} style={{ flexShrink: 0, overflow: 'visible' }}>
              <g transform={`translate(0, ${(260 - s) / 2})`}>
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
                    <path
                      d={`M 0,0 A ${r},${r} 0 0,1 0,${s} Z`}
                      fill={item.color}
                      transform={`translate(${-splitAmt * 0.35}, 0)`}
                    />
                    <path
                      d={`M ${s},0 A ${r},${r} 0 0,0 ${s},${s} Z`}
                      fill={item.color}
                      transform={`translate(${splitAmt * 0.35}, 0)`}
                    />
                  </>
                )}
                {item.type === 'split-open' && (
                  <>
                    <circle cx={r} cy={r} r={r * 0.92} fill={item.secondary ?? COLORS.white} />
                    <path
                      d={`M ${r},0 A ${r},${r} 0 0,0 ${r},${s} Z`}
                      fill={item.color}
                      transform={`translate(${-splitAmt}, 0)`}
                    />
                    <path
                      d={`M ${r},0 A ${r},${r} 0 0,1 ${r},${s} Z`}
                      fill={item.color}
                      transform={`translate(${splitAmt}, 0)`}
                    />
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
