import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

interface Spot {
  label: string;
  pinX: number;
  pinY: number;
  appearFrame: number;
}

const SPOTS: Spot[] = [
  { label: '1. Chaayos', pinX: 1080, pinY: 430, appearFrame: 6 },
  { label: '2. Agara', pinX: 1320, pinY: 640, appearFrame: 18 },
  { label: '3. Third Wave', pinX: 1460, pinY: 360, appearFrame: 30 },
  { label: '4. Blossom', pinX: 1180, pinY: 260, appearFrame: 42 },
];

// Deterministic organic city silhouette mask for Bengaluru dot-matrix map
function isInsideCityDot(col: number, row: number): boolean {
  const cx = col - 18;
  const cy = row - 8.5;
  const dist = Math.sqrt((cx * 0.72) ** 2 + cy ** 2);
  const wobble = Math.sin(col * 0.55) * 1.4 + Math.cos(row * 0.8) * 1.1;
  if (dist + wobble < 7.8) return true;
  // Secondary suburban clusters (Whitefield / Electronics City / Yelahanka)
  const eastDist = Math.sqrt((col - 28) ** 2 + (row - 7) ** 2);
  if (eastDist < 3.4) return true;
  const southDist = Math.sqrt((col - 22) ** 2 + (row - 15) ** 2);
  if (southDist < 2.8) return true;
  const northDist = Math.sqrt((col - 15) ** 2 + (row - 2) ** 2);
  if (northDist < 2.6) return true;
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
  const { fps } = useVideoConfig();

  // Phase A (0..68): "Verified coordinates." on Sand
  if (frame < 68) {
    const enter = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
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
            fontSize: 48,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            opacity: enter,
            transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`,
          }}
        >
          Verified coordinates.
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B (68..136): Dotted map + Poppy pins + 1..4 list
  if (frame < 136) {
    const local = frame - 68;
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
        {/* Dotted map grid */}
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              if (!isInsideCityDot(c, r)) return null;
              const px = 440 + c * 42;
              const py = 150 + r * 46;
              // Highlight dots near active pins
              const nearPin = SPOTS.some(
                (s) => local >= s.appearFrame && Math.hypot(px - s.pinX, py - s.pinY) < 90
              );
              return (
                <circle
                  key={`${r}-${c}`}
                  cx={px}
                  cy={py}
                  r={7.5}
                  fill={nearPin ? '#8E8E8E' : '#404040'}
                />
              );
            })
          )}

          {SPOTS.map((spot) => {
            const p = spring({
              frame: Math.max(0, local - spot.appearFrame),
              fps,
              config: { damping: 14, stiffness: 220 },
            });
            return local >= spot.appearFrame ? (
              <MapPin key={spot.label} x={spot.pinX} y={spot.pinY} scale={p} />
            ) : null;
          })}
        </svg>

        {/* Bottom-left numbered list */}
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
            const appeared = local >= spot.appearFrame;
            const nextSpot = SPOTS[idx + 1];
            const isNewest = appeared && (!nextSpot || local < nextSpot.appearFrame);
            const enter = spring({
              frame: Math.max(0, local - spot.appearFrame),
              fps,
              config: { damping: 18, stiffness: 200 },
            });
            return (
              <div
                key={spot.label}
                style={{
                  fontSize: 108,
                  fontWeight: 500,
                  letterSpacing: '-0.035em',
                  lineHeight: 0.98,
                  color: isNewest ? COLORS.white : appeared ? 'rgba(255,255,255,0.78)' : '#323232',
                  opacity: appeared ? enter : 0.35,
                  transform: `translateY(${appeared ? interpolate(enter, [0, 1], [18, 0]) : 18}px)`,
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

  // Phase C (136..206): Fast horizontal rolling circles curtain wipe on Sand
  const localC = frame - 136;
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
        const speed = 22 + rowIdx * 4;
        const offset = dir * localC * speed - (dir > 0 ? 1400 : -200);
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
            {Array.from({ length: 16 }).map((__, colIdx) => {
              const color = CURTAIN_COLORS[(rowIdx * 3 + colIdx) % CURTAIN_COLORS.length];
              return (
                <div
                  key={colIdx}
                  style={{
                    width: diameter,
                    height: diameter,
                    borderRadius: '50%',
                    backgroundColor: color,
                    flexShrink: 0,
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
