import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_FAMILY, easeInOutCubic } from '../theme';

const HOODS = ['HSR', 'Koramangala', 'Indiranagar', 'Church St'];

export const Scene08DeployOdometer: React.FC = () => {
  const frame = useCurrentFrame();

  // Rapid vertical odometer scrolling smoothly through all 4 neighborhoods over 34 frames
  const progress = easeInOutCubic(frame / 30);
  const activeFloat = interpolate(progress, [0, 1], [0, 3]);
  const activeIndex = Math.round(activeFloat);
  const rowHeight = 250;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.sandLight,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      {/* Left 38% Poppy block */}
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

      {/* Right 62% Sand odometer drum */}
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
            const isActive = i === activeIndex;
            const fontSize = name.length > 9 ? 132 : 180;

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
                  transform: `translateY(${y}px)`,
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
