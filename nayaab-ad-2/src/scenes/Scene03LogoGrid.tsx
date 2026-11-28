import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_EXPO_OUT, EASE_SWISS, FONT_FAMILY, prog } from '../theme';
import { NayaabMark } from '../components/NayaabMark';

export const Scene03LogoGrid: React.FC = () => {
  const frame = useCurrentFrame();

  const gridFade = prog(frame, 0, 0.35, EASE_SWISS);
  const logoSlide = prog(frame, 0.12, 1.35, EASE_EXPO_OUT);
  const zoomOut = prog(frame, 0.85, 2.26, EASE_EXPO_OUT);

  const scale = interpolate(zoomOut, [0, 1], [1.95, 1.1]);
  const tx = interpolate(logoSlide, [0, 1], [1150, 0]) + interpolate(zoomOut, [0, 1], [160, -20]);

  const lineColor = `rgba(255,255,255,${0.38 * gridFade})`;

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
          alignItems: 'baseline',
          gap: 44,
          transform: `translateX(${tx}px) scale(${scale})`,
        }}
      >
        <div style={{ position: 'absolute', left: -2400, right: -2400, top: -18, height: 1.5, backgroundColor: lineColor }} />
        <div style={{ position: 'absolute', left: -2400, right: -2400, bottom: -18, height: 1.5, backgroundColor: lineColor }} />
        <div style={{ position: 'absolute', left: -2400, right: -2400, top: -210, height: 1, backgroundColor: `rgba(255,255,255,${0.18 * gridFade})` }} />
        <div style={{ position: 'absolute', top: -1200, bottom: -1200, left: -18, width: 1.5, backgroundColor: lineColor }} />
        <div style={{ position: 'absolute', top: -1200, bottom: -1200, left: 530, width: 1, backgroundColor: `rgba(255,255,255,${0.2 * gridFade})` }} />
        <div style={{ position: 'absolute', top: -1200, bottom: -1200, left: -340, width: 1, backgroundColor: `rgba(255,255,255,${0.18 * gridFade})` }} />

        <svg
          width="600"
          height="260"
          viewBox="0 0 600 260"
          style={{ position: 'absolute', left: -56, top: -54, pointerEvents: 'none', opacity: gridFade }}
        >
          <polyline points="46,12 46,46 12,46" fill="none" stroke={COLORS.poppy} strokeWidth="14" />
          <polyline points="12,208 46,208 46,242" fill="none" stroke={COLORS.poppy} strokeWidth="14" />
          <polyline points="540,18 540,46 568,46" fill="none" stroke={COLORS.skyBlue} strokeWidth="6" />
        </svg>

        <NayaabMark fontSize={172} color={COLORS.white} />
        <span
          style={{
            fontSize: 186,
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
