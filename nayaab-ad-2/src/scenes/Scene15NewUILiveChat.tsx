import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

const BURST_PALETTE = [
  COLORS.white,
  '#5A5A5A',
  '#8C8C8C',
  COLORS.poppy,
  COLORS.skyBlue,
  COLORS.white,
];

export const Scene15NewUILiveChat: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase A (0..134f): Perspective concentric tunnel + "New UI. Live chat."
  if (frame < 134) {
    const enter = prog(frame, 0, 0.55, EASE_SWISS);
    const rings = 9;
    const dotsPerRing = 26;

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
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {Array.from({ length: rings }).map((_, rIdx) => {
            const zProgress = ((rIdx / rings) + frame * 0.0048) % 1;
            const radius = 215 + Math.pow(zProgress, 1.6) * 1020;
            const dotR = 6 + zProgress * 10;
            const alpha = interpolate(zProgress, [0, 0.14, 0.85, 1], [0.85, 0.44, 0.24, 0.04]);
            const rotOffset = rIdx * 0.12 + frame * 0.0012;

            return Array.from({ length: dotsPerRing }).map((__, dIdx) => {
              const angle = (dIdx / dotsPerRing) * Math.PI * 2 + rotOffset;
              const cx = 960 + Math.cos(angle) * radius;
              const cy = 540 + Math.sin(angle) * radius;
              return (
                <circle
                  key={`${rIdx}-${dIdx}`}
                  cx={cx}
                  cy={cy}
                  r={dotR}
                  fill={rIdx === 0 ? `rgba(255,255,255,${alpha})` : `rgba(185,185,185,${alpha})`}
                />
              );
            });
          })}
        </svg>

        <div
          style={{
            position: 'relative',
            textAlign: 'center',
            fontSize: 54,
            fontWeight: 500,
            letterSpacing: '-0.025em',
            lineHeight: 1.15,
            color: COLORS.white,
            opacity: interpolate(enter, [0, 0.3, 1], [0, 1, 1]),
            transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
          }}
        >
          <div>New UI.</div>
          <div>Same city.</div>
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B (134..274f): Radial pill-streaks + "no swipes, no bios, no 'let's circle back'"
  const local = frame - 134;
  const enter = prog(local, 0, 0.6, EASE_SWISS);
  const particleCount = 72;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {Array.from({ length: particleCount }).map((_, i) => {
          const angle = i * 2.3999632;
          const baseZ = ((i * 0.137) % 1) * 0.72;
          const travel = (baseZ + local * 0.0058) % 1.15;
          const dist = 110 + Math.pow(travel, 1.65) * 1220;
          const cx = 960 + Math.cos(angle) * dist * 1.35;
          const cy = 540 + Math.sin(angle) * dist * 0.85;
          const r = 5 + travel * 16;
          const color = BURST_PALETTE[i % BURST_PALETTE.length];
          const opacity = interpolate(travel, [0, 0.12, 0.9, 1.15], [0.15, 0.95, 0.95, 0.15]);

          if (i % 7 === 0 && travel > 0.35) {
            const deg = (angle * 180) / Math.PI;
            return (
              <rect
                key={i}
                x={cx - r * 2.4}
                y={cy - r * 0.55}
                width={r * 4.8}
                height={r * 1.1}
                rx={r * 0.55}
                fill={COLORS.white}
                opacity={opacity}
                transform={`rotate(${deg} ${cx} ${cy})`}
              />
            );
          }

          return <circle key={i} cx={cx} cy={cy} r={r} fill={color} opacity={opacity} />;
        })}
      </svg>

      <div
        style={{
          position: 'absolute',
          left: 110,
          bottom: 130,
          fontSize: 48,
          fontWeight: 500,
          letterSpacing: '-0.02em',
          lineHeight: 1.25,
          color: COLORS.white,
          opacity: interpolate(enter, [0, 0.3, 1], [0, 1, 1]),
          transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
        }}
      >
        <div>no swipes, no influencers,</div>
        <div>no &apos;let&apos;s circle back&apos;</div>
      </div>
    </AbsoluteFill>
  );
};
