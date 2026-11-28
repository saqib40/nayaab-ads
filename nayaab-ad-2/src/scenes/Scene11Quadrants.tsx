import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_EXPO_OUT, EASE_IN_OUT, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

export const Scene11Quadrants: React.FC = () => {
  const frame = useCurrentFrame();

  // Matches sec26_30.png row 5 cols 6-9: Poppy slides from left, Black slides top, Sky Blue slides bottom, Sand fills top-right
  const tlSlide = prog(frame, 0.06, 0.48, EASE_EXPO_OUT);
  const trSlide = prog(frame, 0.1, 0.52, EASE_EXPO_OUT);
  const blSlide = prog(frame, 0.0, 0.44, EASE_EXPO_OUT);
  const brSlide = prog(frame, 0.08, 0.5, EASE_EXPO_OUT);

  const labelEnter = prog(frame, 0.32, 0.72, EASE_SWISS);
  const animWipe = prog(frame, 2.1, 2.65, EASE_IN_OUT);
  const animProgress = interpolate(frame, [126, 274], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const qW = 960;
  const qH = 540;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.sand,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      {/* Top-Left: Black — Riemann Hypothesis */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: qW,
          height: qH,
          backgroundColor: COLORS.black,
          transform: `translateY(${interpolate(tlSlide, [0, 1], [-qH, 0])}px)`,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: labelEnter * (1 - animWipe),
            transform: `translateY(${interpolate(animWipe, [0, 1], [0, -140])}px)`,
          }}
        >
          <span style={{ fontSize: 48, fontWeight: 500, letterSpacing: '-0.02em', color: COLORS.white }}>
            Riemann Hypothesis
          </span>
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: animWipe,
            transform: `translateY(${interpolate(animWipe, [0, 1], [qH, 0])}px)`,
          }}
        >
          <svg width={520} height={360} viewBox="0 0 520 360">
            {Array.from({ length: 12 }).map((_, i) => {
              const col = i % 4;
              const row = Math.floor(i / 4);
              const x = 60 + col * 120;
              const y = 50 + row * 110;
              const active = row === 2 && (col === 1 || col === 2);
              const rot = animProgress * (i % 2 === 0 ? 180 : -180);
              return (
                <g key={i} transform={`translate(${x}, ${y}) rotate(${rot})`}>
                  {active ? (
                    <circle cx={0} cy={0} r={32} fill={COLORS.poppy} />
                  ) : (
                    <circle cx={0} cy={0} r={32} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth={2} />
                  )}
                  {i % 3 === 0 && (
                    <line x1={-32} y1={0} x2={32} y2={0} stroke="rgba(255,255,255,0.6)" strokeWidth={1.5} />
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Top-Right: Sand — Bad Board Games */}
      <div
        style={{
          position: 'absolute',
          left: qW,
          top: 0,
          width: qW,
          height: qH,
          backgroundColor: COLORS.sand,
          transform: `translateX(${interpolate(trSlide, [0, 1], [qW, 0])}px)`,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: labelEnter * (1 - animWipe),
            transform: `translateY(${interpolate(animWipe, [0, 1], [0, -140])}px)`,
          }}
        >
          <span style={{ fontSize: 48, fontWeight: 500, letterSpacing: '-0.02em', color: COLORS.black }}>
            Bad Board Games
          </span>
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: animWipe,
            transform: `translateY(${interpolate(animWipe, [0, 1], [qH, 0])}px) translateX(${interpolate(
              animProgress,
              [0, 1],
              [110, -140]
            )}px)`,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          {[COLORS.poppy, COLORS.white, COLORS.skyBlue, COLORS.black].map((c, idx) => (
            <div
              key={idx}
              style={{
                width: 340,
                height: 340,
                borderRadius: '50%',
                backgroundColor: c,
                flexShrink: 0,
                transform: `translateY(${Math.sin(animProgress * Math.PI * 2 + idx) * 65}px)`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom-Left: Poppy — 7 AM Suffering */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: qH,
          width: qW,
          height: qH,
          backgroundColor: COLORS.poppy,
          transform: `translateX(${interpolate(blSlide, [0, 1], [-qW, 0])}px)`,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: labelEnter * (1 - animWipe),
            transform: `translateY(${interpolate(animWipe, [0, 1], [0, 140])}px)`,
          }}
        >
          <span style={{ fontSize: 48, fontWeight: 500, letterSpacing: '-0.02em', color: COLORS.black }}>
            7 AM Suffering
          </span>
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: animWipe,
            transform: `translateY(${interpolate(animWipe, [0, 1], [-qH, 0])}px)`,
          }}
        >
          <div style={{ position: 'absolute', top: 220, left: 0, right: 0, height: 100, backgroundColor: COLORS.sand }} />
          <div style={{ display: 'flex', transform: `translateX(${interpolate(animProgress, [0, 1], [-100, 90])}px)` }}>
            {[COLORS.sand, COLORS.black, COLORS.sand, COLORS.black, COLORS.sand].map((c, i) => (
              <div key={i} style={{ width: 240, height: 240, borderRadius: '50%', backgroundColor: c, flexShrink: 0 }} />
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 40,
              transform: `translateX(${interpolate(animProgress, [0, 1], [80, -120])}px)`,
            }}
          >
            {[COLORS.black, COLORS.sand, COLORS.black, COLORS.skyBlue].map((c, i) => (
              <div key={i} style={{ width: 240, height: 240, borderRadius: '50%', backgroundColor: c, flexShrink: 0 }} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom-Right: Sky Blue — Unsolicited Opinions */}
      <div
        style={{
          position: 'absolute',
          left: qW,
          top: qH,
          width: qW,
          height: qH,
          backgroundColor: COLORS.skyBlue,
          transform: `translateY(${interpolate(brSlide, [0, 1], [qH, 0])}px)`,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: labelEnter * (1 - animWipe),
            transform: `translateY(${interpolate(animWipe, [0, 1], [0, 140])}px)`,
          }}
        >
          <span style={{ fontSize: 48, fontWeight: 500, letterSpacing: '-0.02em', color: COLORS.black }}>
            Unsolicited Opinions
          </span>
        </div>

        <svg
          width={qW}
          height={qH}
          viewBox="0 0 960 540"
          style={{
            position: 'absolute',
            opacity: animWipe,
            transform: `translateY(${interpolate(animWipe, [0, 1], [-qH, 0])}px)`,
          }}
        >
          {[
            { size: 420, rot: animProgress * 110 },
            { size: 280, rot: -animProgress * 140 + 25 },
            { size: 150, rot: animProgress * 180 + 45 },
          ].map((sq, idx) => (
            <g key={idx} transform={`translate(480, 270) rotate(${sq.rot})`}>
              <rect
                x={-sq.size / 2}
                y={-sq.size / 2}
                width={sq.size}
                height={sq.size}
                fill="none"
                stroke="rgba(0,0,0,0.45)"
                strokeWidth={2}
              />
              <circle cx={-sq.size / 2} cy={-sq.size / 2} r={7} fill={COLORS.poppy} />
              <circle cx={sq.size / 2} cy={sq.size / 2} r={7} fill={COLORS.white} />
              <circle cx={sq.size / 2} cy={-sq.size / 2} r={7} fill={COLORS.black} />
            </g>
          ))}
        </svg>
      </div>
    </AbsoluteFill>
  );
};
