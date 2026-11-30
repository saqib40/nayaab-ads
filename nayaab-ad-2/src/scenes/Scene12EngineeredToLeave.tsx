import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_IN_OUT, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

export const Scene12EngineeredToLeave: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < 136) {
    const words = ['engineered', 'purely', 'to'];

    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.offWhite,
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: FONT_FAMILY,
        }}
      >
        <div style={{ display: 'flex', gap: 14, fontSize: 48, fontWeight: 500, letterSpacing: '-0.02em', color: COLORS.black }}>
          {words.map((w, idx) => {
            const p = prog(frame, idx * 0.22, idx * 0.22 + 0.42, EASE_SWISS);
            return (
              <span
                key={w}
                style={{
                  opacity: interpolate(p, [0, 0.3, 1], [0, 1, 1]),
                  transform: `translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  const local = frame - 136;
  const l1 = prog(local, 0.05, 0.45, EASE_SWISS);
  const l2 = prog(local, 0.35, 0.78, EASE_SWISS);
  const l3 = prog(local, 0.65, 1.1, EASE_SWISS);
  const textOut = prog(local, 1.75, 2.35, EASE_IN_OUT);

  const circleRise = prog(local, 1.65, 2.75, EASE_SWISS);
  const expandT = prog(local, 3.25, 4.55, EASE_IN_OUT);
  const baseR = interpolate(circleRise, [0, 1], [0, 124]);
  const circleRadius = baseR + expandT * 1260;
  const circleY = interpolate(circleRise, [0, 1], [420, 0]) * (1 - expandT);

  const ringSpin = interpolate(local, [95, 274], [0, Math.PI * 1.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const insideText = prog(local, 3.65, 4.3, EASE_SWISS);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 90,
          fontSize: 162,
          fontWeight: 500,
          letterSpacing: '-0.04em',
          lineHeight: 0.96,
          color: COLORS.white,
          opacity: 1 - textOut,
          transform: `translateY(${-textOut * 24}px)`,
        }}
      >
        <div style={{ opacity: l1, transform: `translateY(${interpolate(l1, [0, 1], [24, 0])}px)` }}>trick you</div>
        <div style={{ opacity: l2, transform: `translateY(${interpolate(l2, [0, 1], [24, 0])}px)` }}>into leaving</div>
        <div style={{ opacity: l3, transform: `translateY(${interpolate(l3, [0, 1], [24, 0])}px)` }}>your PG.</div>
      </div>

      {local >= 95 && (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2 + ringSpin;
            const orbitR = 96 * (1 - expandT);
            const cx = 960 + Math.cos(angle) * orbitR;
            const cy = 540 + Math.sin(angle) * orbitR;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={135}
                fill="none"
                stroke="rgba(204,196,181,0.34)"
                strokeWidth={1.5}
                opacity={(1 - expandT) * circleRise}
              />
            );
          })}
          <circle cx={960} cy={540 + circleY} r={circleRadius} fill={COLORS.sand} />
        </svg>
      )}

      {insideText > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: insideText,
            transform: `translateY(${interpolate(insideText, [0, 1], [12, 0])}px)`,
          }}
        >
          <span
            style={{
              fontSize: 48,
              fontWeight: 500,
              letterSpacing: '-0.02em',
              color: COLORS.black,
            }}
          >
            Verified
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};
