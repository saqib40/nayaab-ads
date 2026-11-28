import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_IN_OUT, EASE_POP, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

interface Spot {
  label: string;
  pinX: number;
  pinY: number;
  appearSec: number;
}

const SPOTS: Spot[] = [
  { label: '1. Chaayos', pinX: 1080, pinY: 430, appearSec: 0.15 },
  { label: '2. Agara', pinX: 1320, pinY: 640, appearSec: 0.52 },
  { label: '3. Third Wave', pinX: 1460, pinY: 360, appearSec: 0.90 },
  { label: '4. Blossom', pinX: 1180, pinY: 260, appearSec: 1.28 },
];

function isInsideCityDot(col: number, row: number): boolean {
  const cx = col - 18;
  const cy = row - 8.5;
  const dist = Math.sqrt((cx * 0.72) ** 2 + cy ** 2);
  const wobble = Math.sin(col * 0.55) * 1.4 + Math.cos(row * 0.8) * 1.1;
  if (dist + wobble < 7.8) return true;
  if (Math.sqrt((col - 28) ** 2 + (row - 7) ** 2) < 3.4) return true;
  if (Math.sqrt((col - 22) ** 2 + (row - 15) ** 2) < 2.8) return true;
  if (Math.sqrt((col - 15) ** 2 + (row - 2) ** 2) < 2.6) return true;
  return false;
}

const MapPin: React.FC<{ x: number; y: number; scale: number }> = ({ x, y, scale }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path
      d="M 0,0 C -18,-22 -28,-38 -28,-54 A 28,28 0 1,1 28,-54 C 28,-38 18,-22 0,0 Z"
      fill={COLORS.poppy}
    />
    <circle cx={0} cy={-54} r={9} fill={COLORS.black} />
  </g>
);

const CURTAIN_COLORS = [COLORS.black, COLORS.skyBlue, COLORS.poppy, COLORS.white];

export const Scene13VerifiedCoords: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase A (0..136f): Continues seamlessly from Scene 12's "Verified" -> "Verified coordinates."
  if (frame < 136) {
    const enter2 = prog(frame, 0.2, 0.85, EASE_SWISS);
    const shiftX = interpolate(enter2, [0, 1], [140, 0]);

    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.sand,
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: FONT_FAMILY,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 14,
            fontSize: 48,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            transform: `translateX(${shiftX}px)`,
          }}
        >
          <span>Verified</span>
          <span
            style={{
              opacity: interpolate(enter2, [0, 0.3, 1], [0, 1, 1]),
              clipPath: `inset(0 ${interpolate(enter2, [0, 1], [100, 0])}% 0 0)`,
              display: 'inline-block',
            }}
          >
            coordinates.
          </span>
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B (136..272f): Dotted map + Poppy pins + 1..4 list
  if (frame < 272) {
    const local = frame - 136;
    const cols = 34;
    const rows = 18;

    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.black,
          fontFamily: FONT_FAMILY,
          overflow: 'hidden',
        }}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              if (!isInsideCityDot(c, r)) return null;
              const px = 440 + c * 42;
              const py = 150 + r * 46;
              let highlight = 0;
              SPOTS.forEach((s) => {
                const sp = prog(local, s.appearSec, s.appearSec + 0.35, EASE_SWISS);
                const d = Math.hypot(px - s.pinX, py - s.pinY);
                if (d < 105) {
                  highlight = Math.max(highlight, sp * (1 - d / 115));
                }
              });
              const dotR = 7.2 + highlight * 2.2;
              const cVal = Math.round(62 + highlight * 120);
              return (
                <circle key={`${r}-${c}`} cx={px} cy={py} r={dotR} fill={`rgb(${cVal},${cVal},${cVal})`} />
              );
            })
          )}

          {SPOTS.map((spot) => {
            const p = prog(local, spot.appearSec, spot.appearSec + 0.32, EASE_POP);
            return p > 0.01 ? <MapPin key={spot.label} x={spot.pinX} y={spot.pinY} scale={p} /> : null;
          })}
        </svg>

        <div
          style={{
            position: 'absolute',
            left: 56,
            bottom: 72,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          {SPOTS.map((spot, idx) => {
            const enter = prog(local, spot.appearSec, spot.appearSec + 0.3, EASE_SWISS);
            const nextSpot = SPOTS[idx + 1];
            const isNewest = enter > 0.1 && (!nextSpot || local < nextSpot.appearSec * 60);
            return (
              <div
                key={spot.label}
                style={{
                  fontSize: 108,
                  fontWeight: 500,
                  letterSpacing: '-0.035em',
                  lineHeight: 0.98,
                  color: isNewest ? COLORS.white : enter > 0.1 ? 'rgba(255,255,255,0.78)' : '#323232',
                  opacity: enter > 0.02 ? interpolate(enter, [0, 0.3, 1], [0.3, 1, 1]) : 0.32,
                  transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
                }}
              >
                {spot.label}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  // Phase C (272..412f): 4-row circle curtain wipe shrinking to zero before Scene 14
  const localC = frame - 272;
  const rowCount = 4;
  const diameter = 270;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.sand,
        overflow: 'hidden',
      }}
    >
      {Array.from({ length: rowCount }).map((_, rowIdx) => {
        const dir = rowIdx % 2 === 0 ? -1 : 1;
        const slideT = prog(localC, 0, 1.5, EASE_IN_OUT);
        const span = 1000 + rowIdx * 160;
        const offset = dir * slideT * span - (dir > 0 ? 1100 : 50);

        return (
          <div
            key={rowIdx}
            style={{
              position: 'absolute',
              top: rowIdx * diameter,
              left: 0,
              display: 'flex',
              transform: `translateX(${offset}px)`,
            }}
          >
            {Array.from({ length: 14 }).map((__, colIdx) => {
              const color = CURTAIN_COLORS[(rowIdx * 3 + colIdx) % CURTAIN_COLORS.length];
              const delay = 1.1 + colIdx * 0.036 + rowIdx * 0.045;
              const shrink = prog(localC, delay, delay + 0.36, EASE_IN_OUT);
              const s = 1 - shrink;
              return (
                <div
                  key={colIdx}
                  style={{
                    width: diameter,
                    height: diameter,
                    borderRadius: '50%',
                    backgroundColor: color,
                    flexShrink: 0,
                    transform: `scale(${s})`,
                  }}
                />
              );
            })}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
