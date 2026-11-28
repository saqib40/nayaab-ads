import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

export const Scene11Quadrants: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A (0..76): 4 crisp quadrants with labels
  // Phase B (76..137): Labels fade out, 4 generative animations run in each quadrant
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
  const textOpacity = frame < 62 ? enter : interpolate(frame, [62, 76], [1, 0], { extrapolateRight: 'clamp' });
  const animProgress = interpolate(frame, [70, 137], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const animOpacity = interpolate(frame, [68, 82], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const qW = 960;
  const qH = 540;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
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
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            fontSize: 48,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.white,
            opacity: textOpacity,
          }}
        >
          Riemann Hypothesis
        </span>

        {animOpacity > 0 && (
          <svg
            width={520}
            height={360}
            viewBox="0 0 520 360"
            style={{ position: 'absolute', opacity: animOpacity }}
          >
            {Array.from({ length: 12 }).map((_, i) => {
              const col = i % 4;
              const row = Math.floor(i / 4);
              const x = 60 + col * 120;
              const y = 50 + row * 110;
              const active = (row === 2 && (col === 1 || col === 2));
              const rot = animProgress * (i % 2 === 0 ? 180 : -180);
              return (
                <g key={i} transform={`translate(${x}, ${y}) rotate(${rot})`}>
                  {active ? (
                    <circle cx={0} cy={0} r={32} fill={COLORS.poppy} />
                  ) : (
                    <circle
                      cx={0}
                      cy={0}
                      r={32}
                      fill="none"
                      stroke="rgba(255,255,255,0.75)"
                      strokeWidth={2}
                    />
                  )}
                  {i % 3 === 0 && (
                    <line x1={-32} y1={0} x2={32} y2={0} stroke="rgba(255,255,255,0.6)" strokeWidth={1.5} />
                  )}
                </g>
              );
            })}
          </svg>
        )}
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
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            fontSize: 48,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            opacity: textOpacity,
          }}
        >
          Bad Board Games
        </span>

        {animOpacity > 0 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: animOpacity,
              transform: `translateX(${interpolate(animProgress, [0, 1], [120, -120])}px)`,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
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
                  transform: `translateY(${Math.sin(animProgress * Math.PI * 2 + idx) * 60}px)`,
                }}
              />
            ))}
          </div>
        )}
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
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            fontSize: 48,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            opacity: textOpacity,
          }}
        >
          7 AM Suffering
        </span>

        {animOpacity > 0 && (
          <div style={{ position: 'absolute', inset: 0, opacity: animOpacity }}>
            <div
              style={{
                position: 'absolute',
                top: 220,
                left: 0,
                right: 0,
                height: 100,
                backgroundColor: COLORS.sand,
              }}
            />
            <div
              style={{
                display: 'flex',
                transform: `translateX(${interpolate(animProgress, [0, 1], [-80, 80])}px)`,
              }}
            >
              {[COLORS.sand, COLORS.black, COLORS.sand, COLORS.black, COLORS.sand].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: 240,
                    height: 240,
                    borderRadius: '50%',
                    backgroundColor: c,
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 40,
                transform: `translateX(${interpolate(animProgress, [0, 1], [60, -100])}px)`,
              }}
            >
              {[COLORS.black, COLORS.sand, COLORS.black, COLORS.skyBlue].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: 240,
                    height: 240,
                    borderRadius: '50%',
                    backgroundColor: c,
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>
          </div>
        )}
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
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            fontSize: 48,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            opacity: textOpacity,
          }}
        >
          Unsolicited Opinions
        </span>

        {animOpacity > 0 && (
          <svg
            width={qW}
            height={qH}
            viewBox="0 0 960 540"
            style={{ position: 'absolute', opacity: animOpacity }}
          >
            {[
              { size: 420, rot: animProgress * 90 },
              { size: 280, rot: -animProgress * 120 + 25 },
              { size: 150, rot: animProgress * 160 + 45 },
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
        )}
      </div>
    </AbsoluteFill>
  );
};
