import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {MicroHud} from '../components/MicroHud';
import {FONT_SANS} from '../styles/fonts';

interface LayoutKeyframe {
  frame: number;
  w: number;
  h: number;
  marginSize: number;
  cols: number;
  colOpacity: number;
  wordmarkSize: number;
  mode: 'center-word' | 'top-center' | 'split-top' | 'center-secondary';
  primaryText: string;
  secondaryText?: string;
}

const KEYFRAMES: LayoutKeyframe[] = [
  // Large Margins diagram (frames 0..17)
  {
    frame: 0,
    w: 980,
    h: 440,
    marginSize: 146,
    cols: 0,
    colOpacity: 0,
    wordmarkSize: 186,
    mode: 'center-word',
    primaryText: 'Kerala',
  },
  {
    frame: 17,
    w: 980,
    h: 440,
    marginSize: 146,
    cols: 0,
    colOpacity: 0,
    wordmarkSize: 186,
    mode: 'center-word',
    primaryText: 'Kerala',
  },
  // Snap small emblem box (frames 18..41)
  {
    frame: 22,
    w: 330,
    h: 148,
    marginSize: 48,
    cols: 0,
    colOpacity: 0,
    wordmarkSize: 64,
    mode: 'center-word',
    primaryText: 'Kerala',
  },
  {
    frame: 41,
    w: 330,
    h: 148,
    marginSize: 48,
    cols: 0,
    colOpacity: 0,
    wordmarkSize: 64,
    mode: 'center-word',
    primaryText: 'Kerala',
  },
  // Expand into portrait poster with top-center Kerala (frames 42..70)
  {
    frame: 46,
    w: 540,
    h: 700,
    marginSize: 50,
    cols: 8,
    colOpacity: 0,
    wordmarkSize: 48,
    mode: 'top-center',
    primaryText: 'Kerala',
  },
  {
    frame: 70,
    w: 540,
    h: 700,
    marginSize: 50,
    cols: 8,
    colOpacity: 0,
    wordmarkSize: 48,
    mode: 'top-center',
    primaryText: 'Kerala',
  },
  // Reveal 8 vertical grid columns ("B / Grids") (frames 71..94)
  {
    frame: 75,
    w: 540,
    h: 700,
    marginSize: 50,
    cols: 8,
    colOpacity: 1,
    wordmarkSize: 48,
    mode: 'top-center',
    primaryText: 'Kerala',
  },
  {
    frame: 94,
    w: 540,
    h: 700,
    marginSize: 50,
    cols: 8,
    colOpacity: 1,
    wordmarkSize: 48,
    mode: 'top-center',
    primaryText: 'Kerala',
  },
  // Wide landscape layout: Kerala (left) + Kochi (right) (frames 95..118)
  {
    frame: 99,
    w: 920,
    h: 540,
    marginSize: 50,
    cols: 8,
    colOpacity: 1,
    wordmarkSize: 46,
    mode: 'split-top',
    primaryText: 'Kerala',
    secondaryText: 'Kochi',
  },
  {
    frame: 118,
    w: 920,
    h: 540,
    marginSize: 50,
    cols: 8,
    colOpacity: 1,
    wordmarkSize: 46,
    mode: 'split-top',
    primaryText: 'Kerala',
    secondaryText: 'Kochi',
  },
  // Square layout: Kochi top-center (frames 119..142)
  {
    frame: 123,
    w: 560,
    h: 560,
    marginSize: 50,
    cols: 8,
    colOpacity: 1,
    wordmarkSize: 46,
    mode: 'top-center',
    primaryText: 'Kochi',
  },
  {
    frame: 142,
    w: 560,
    h: 560,
    marginSize: 50,
    cols: 8,
    colOpacity: 1,
    wordmarkSize: 46,
    mode: 'top-center',
    primaryText: 'Kochi',
  },
  // Tall portrait layout: Alleppey centered (frames 143..160)
  {
    frame: 147,
    w: 540,
    h: 760,
    marginSize: 50,
    cols: 8,
    colOpacity: 1,
    wordmarkSize: 48,
    mode: 'center-secondary',
    primaryText: 'Alleppey',
  },
  {
    frame: 160,
    w: 540,
    h: 760,
    marginSize: 50,
    cols: 8,
    colOpacity: 1,
    wordmarkSize: 48,
    mode: 'center-secondary',
    primaryText: 'Alleppey',
  },
  // Square layout: Kerala centered (frames 161..168)
  {
    frame: 165,
    w: 560,
    h: 560,
    marginSize: 50,
    cols: 8,
    colOpacity: 1,
    wordmarkSize: 50,
    mode: 'center-word',
    primaryText: 'Kerala',
  },
];

function lerpKeyframes(frame: number) {
  let prev = KEYFRAMES[0];
  let next = KEYFRAMES[KEYFRAMES.length - 1];
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (frame >= KEYFRAMES[i].frame && frame <= KEYFRAMES[i + 1].frame) {
      prev = KEYFRAMES[i];
      next = KEYFRAMES[i + 1];
      break;
    }
  }
  if (frame >= next.frame) {
    prev = next;
  }

  const span = Math.max(1, next.frame - prev.frame);
  const rawT = prev === next ? 1 : (frame - prev.frame) / span;
  const t = Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, rawT)));

  return {
    w: prev.w + (next.w - prev.w) * t,
    h: prev.h + (next.h - prev.h) * t,
    marginSize: prev.marginSize + (next.marginSize - prev.marginSize) * t,
    colOpacity: prev.colOpacity + (next.colOpacity - prev.colOpacity) * t,
    wordmarkSize: prev.wordmarkSize + (next.wordmarkSize - prev.wordmarkSize) * t,
    active: t > 0.5 ? next : prev,
  };
}

/**
 * Part 2 (12.10s - 17.70s, frames 363..531, local 0..168):
 * Layout rules: Margins -> Grids morphing on crisp white.
 */
export const LayoutGridScene: React.FC = () => {
  const frame = useCurrentFrame();
  const state = lerpKeyframes(frame);
  const {w, h, marginSize: m, colOpacity, wordmarkSize, active} = state;

  const isGrids = frame >= 71;
  const innerW = Math.max(40, w - 2 * m);
  const innerH = Math.max(20, h - 2 * m);
  const numCols = 8;
  const gutter = 12;
  const colW = (innerW - gutter * (numCols - 1)) / numCols;

  const strokeColor = '#8c8c8c';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <MicroHud
        topLeft="8"
        topCenter="Layout"
        bottomLeft={isGrids ? 'B' : 'A'}
        bottomCenter={isGrids ? 'Grids' : 'Margins'}
        color="#111111"
      />

      {/* Main dynamic architectural frame */}
      <div
        style={{
          position: 'relative',
          width: w,
          height: h,
        }}
      >
        <svg
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          style={{position: 'absolute', inset: 0, overflow: 'visible'}}
        >
          {/* Outer frame */}
          <rect
            x={0}
            y={0}
            width={w}
            height={h}
            fill="none"
            stroke={strokeColor}
            strokeWidth={1}
          />
          {/* Margin rules */}
          <line x1={m} y1={0} x2={m} y2={h} stroke={strokeColor} strokeWidth={1} />
          <line x1={w - m} y1={0} x2={w - m} y2={h} stroke={strokeColor} strokeWidth={1} />
          <line x1={0} y1={m} x2={w} y2={m} stroke={strokeColor} strokeWidth={1} />
          <line x1={0} y1={h - m} x2={w} y2={h - m} stroke={strokeColor} strokeWidth={1} />

          {/* 4 corner clearspace circles */}
          {[
            [m / 2, m / 2],
            [w - m / 2, m / 2],
            [m / 2, h - m / 2],
            [w - m / 2, h - m / 2],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={Math.max(4, m / 2 - 1)}
              fill="none"
              stroke={strokeColor}
              strokeWidth={1}
            />
          ))}

          {/* 8-column vertical layout grid */}
          {colOpacity > 0.01 &&
            Array.from({length: numCols}).map((_, idx) => {
              const x = m + idx * (colW + gutter);
              return (
                <rect
                  key={idx}
                  x={x}
                  y={m}
                  width={Math.max(1, colW)}
                  height={innerH}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={0.9}
                  opacity={colOpacity}
                />
              );
            })}
        </svg>

        {/* Typographic placements inside the grid */}
        {active.mode === 'center-word' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_SANS,
              fontSize: wordmarkSize,
              fontWeight: 600,
              letterSpacing: '-0.035em',
              color: '#000000',
              lineHeight: 1,
            }}
          >
            {active.primaryText}
          </div>
        )}

        {active.mode === 'center-secondary' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_SANS,
              fontSize: wordmarkSize,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: '#000000',
              lineHeight: 1,
            }}
          >
            {active.primaryText}
          </div>
        )}

        {active.mode === 'top-center' && (
          <div
            style={{
              position: 'absolute',
              top: m + 2,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              fontFamily: FONT_SANS,
              fontSize: wordmarkSize,
              fontWeight: 600,
              letterSpacing: '-0.035em',
              color: '#000000',
              lineHeight: 1,
            }}
          >
            {active.primaryText}
          </div>
        )}

        {active.mode === 'split-top' && (
          <div
            style={{
              position: 'absolute',
              top: m + 2,
              left: m,
              right: m,
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: FONT_SANS,
              fontSize: wordmarkSize,
              fontWeight: 600,
              letterSpacing: '-0.035em',
              color: '#000000',
              lineHeight: 1,
            }}
          >
            <span>{active.primaryText}</span>
            <span>{active.secondaryText}</span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
