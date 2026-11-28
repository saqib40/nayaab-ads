import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_FAMILY, easeOutCubic } from '../theme';
import { NayaabMark } from '../components/NayaabMark';

export const Scene03LogoGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const t = easeOutCubic(frame / 68);

  // Zoom out and drift right -> center just like Livingbridge grid reveal
  const scale = interpolate(t, [0, 1], [2.05, 1.28]);
  const tx = interpolate(t, [0, 1], [140, -20]);
  const ty = interpolate(t, [0, 1], [24, 0]);

  const markSize = 310;
  const lineColor = 'rgba(255,255,255,0.45)';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: 72,
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
        }}
      >
        {/* Architectural construction grid extending across the canvas */}
        <div
          style={{
            position: 'absolute',
            left: -1200,
            right: -1200,
            top: 0,
            height: 1.5,
            backgroundColor: lineColor,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -1200,
            right: -1200,
            top: markSize,
            height: 1.5,
            backgroundColor: lineColor,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -1200,
            right: -1200,
            top: -190,
            height: 1,
            backgroundColor: 'rgba(255,255,255,0.2)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: -800,
            bottom: -800,
            left: 0,
            width: 1.5,
            backgroundColor: lineColor,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: -800,
            bottom: -800,
            left: -340,
            width: 1,
            backgroundColor: 'rgba(255,255,255,0.2)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: -800,
            bottom: -800,
            left: markSize,
            width: 1,
            backgroundColor: 'rgba(255,255,255,0.22)',
          }}
        />

        {/* Poppy & Sky Blue architectural corner L-guides */}
        <svg
          width="420"
          height="420"
          viewBox="0 0 420 420"
          style={{
            position: 'absolute',
            left: -55,
            top: -55,
            pointerEvents: 'none',
          }}
        >
          <polyline
            points="55,15 55,55 15,55"
            fill="none"
            stroke={COLORS.poppy}
            strokeWidth="20"
          />
          <polyline
            points="15,365 55,365 55,405"
            fill="none"
            stroke={COLORS.poppy}
            strokeWidth="20"
          />
          <polyline
            points="365,15 365,55 405,55"
            fill="none"
            stroke={COLORS.skyBlue}
            strokeWidth="8"
            opacity={0.9}
          />
        </svg>

        <NayaabMark size={markSize} color={COLORS.white} accentColor={COLORS.black} />
        <span
          style={{
            fontSize: 230,
            fontWeight: 600,
            letterSpacing: '-0.04em',
            color: COLORS.white,
            lineHeight: 1,
          }}
        >
          Nayaab
        </span>
      </div>
    </AbsoluteFill>
  );
};
