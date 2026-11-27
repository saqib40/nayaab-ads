import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {FONT_SANS} from '../styles/fonts';

const WORDMARK = 'Kerala';

/**
 * Geometric 6-petal interlocking Kerala knot / lotus-palm emblem in the exact
 * crisp black-stroke visual language of demo.mp4's outro bloom.
 */
const KeralaEmblem: React.FC<{size: number; rotation: number; scale: number}> = ({
  size,
  rotation,
  scale,
}) => {
  const petals = [0, 60, 120, 180, 240, 300];
  return (
    <svg
      width={size}
      height={size}
      viewBox="-120 -120 240 240"
      style={{
        transform: `rotate(${rotation}deg) scale(${scale})`,
      }}
    >
      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            d="M 0 -20 C 30 -20, 52 -50, 28 -80 C 6 -106, -38 -84, -34 -44 C -30 -16, -12 -4, 0 -20 Z"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth={9.5}
            strokeLinejoin="round"
          />
        </g>
      ))}
      <circle cx={0} cy={0} r={22} fill="#ffffff" stroke="#000000" strokeWidth={9.5} />
    </svg>
  );
};

/**
 * Part 4 (24.83s - 30.10s, frames 745..903, local 0..158):
 * Emblem bloom -> collapse to letter K -> rapid type-on "Kerala" -> clean hold.
 */
export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Frames 0..62: Emblem phase
  if (frame < 63) {
    const rotation = interpolate(frame, [0, 62], [-18, 22], {
      easing: Easing.out(Easing.cubic),
      extrapolateRight: 'clamp',
    });
    const entryScale = interpolate(frame, [0, 10], [0.9, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateRight: 'clamp',
    });
    const exitScale = interpolate(frame, [57, 63], [1, 0.72], {
      easing: Easing.in(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill
        style={{
          backgroundColor: '#ffffff',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <KeralaEmblem size={268} rotation={rotation} scale={entryScale * exitScale} />
      </AbsoluteFill>
    );
  }

  // Frames 63..158: Type-on "Kerala" and hold cleanly
  const local = frame - 63;
  // Reveal 1 -> 6 characters across frames 63..78 (approx 3 frames per letter)
  const charsVisible = Math.min(
    WORDMARK.length,
    1 + Math.floor(local / 3),
  );
  const displayText = WORDMARK.slice(0, charsVisible);

  // Measure full wordmark width mentally via fixed left-anchored centered box so letters grow smoothly like demo.mp4!
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          position: 'relative',
          fontFamily: FONT_SANS,
          fontSize: 138,
          fontWeight: 600,
          letterSpacing: '-0.035em',
          lineHeight: 1,
          color: '#000000',
        }}
      >
        {/* Invisible full wordmark reserves exact centered horizontal anchor */}
        <span style={{opacity: 0, userSelect: 'none'}}>{WORDMARK}</span>
        <span
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
          }}
        >
          {displayText}
        </span>
      </div>
    </AbsoluteFill>
  );
};
