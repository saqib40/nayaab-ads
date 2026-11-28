import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_IN_OUT, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

const HOODS = ['HSR', 'Koramangala', 'Indiranagar', 'Church St'];

export const Scene08DeployOdometer: React.FC = () => {
  const frame = useCurrentFrame();

  const panelSlide = prog(frame, 0, 0.35, EASE_SWISS);
  const progress = prog(frame, 0.05, 1.0, EASE_IN_OUT);
  const activeFloat = interpolate(progress, [0, 1], [-0.4, 3]);
  const activeIdx = Math.max(0, Math.min(3, Math.round(activeFloat)));
  const rowHeight = 250;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.sandLight,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 725,
          backgroundColor: COLORS.poppy,
          padding: '54px 56px',
          boxSizing: 'border-box',
          transform: `translateX(${interpolate(panelSlide, [0, 1], [-48, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 500,
            letterSpacing: '-0.025em',
            color: COLORS.white,
            lineHeight: 1.1,
          }}
        >
          Deploying across
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 725,
          right: 0,
          top: 0,
          bottom: 0,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 64,
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: rowHeight }}>
          {HOODS.map((name, i) => {
            const delta = i - activeFloat;
            const y = delta * rowHeight;
            const dist = Math.abs(delta);
            const isActive = i === activeIdx;
            const scale = interpolate(dist, [0, 1, 2], [1, 0.94, 0.9], {
              extrapolateRight: 'clamp',
            });
            const fontSize = name.length > 9 ? 132 : 178;

            return (
              <div
                key={name}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  height: rowHeight,
                  display: 'flex',
                  alignItems: 'center',
                  transformOrigin: 'left center',
                  transform: `translateY(${y}px) scale(${scale})`,
                  fontSize,
                  fontWeight: 500,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  color: isActive ? COLORS.black : 'rgba(255,255,255,0.68)',
                  whiteSpace: 'nowrap',
                }}
              >
                {name}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
