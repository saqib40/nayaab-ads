import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

const BURST_PALETTE = [
  COLORS.white,
  '#5A5A5A',
  '#8C8C8C',
  COLORS.poppy,
  COLORS.skyBlue,
  COLORS.white,
  '#4A4A4A',
];

export const Scene15NewUILiveChat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A (0..67): Concentric tunnel vortex + "New UI. Live chat."
  if (frame < 67) {
    const enter = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
    const rings = 9;
    const dotsPerRing = 24;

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
            const baseProgress = ((rIdx / rings) + frame * 0.0085) % 1;
            const radius = 210 + Math.pow(baseProgress, 1.35) * 950;
            const dotR = 7 + baseProgress * 9;
            const alpha = interpolate(baseProgress, [0, 0.15, 0.85, 1], [0.85, 0.42, 0.25, 0.05]);
            const rotOffset = rIdx * 0.13;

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
                  fill={rIdx === 0 ? `rgba(255,255,255,${alpha})` : `rgba(180,180,180,${alpha})`}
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
            opacity: enter,
            transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
          }}
        >
          <div>New UI.</div>
          <div>Live chat.</div>
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B (67..137): Outward 3D-like colored particle burst + bottom-left copy
  const local = frame - 67;
  const enter = spring({ frame: local, fps, config: { damping: 18, stiffness: 170 } });
  const particleCount = 68;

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
          const angle = i * 2.3999632; // Golden angle distribution
          const baseZ = ((i * 0.137) % 1) * 0.7;
          const travel = (baseZ + local * 0.011) % 1.15;
          const dist = 120 + Math.pow(travel, 1.5) * 1150;
          const cx = 960 + Math.cos(angle) * dist * 1.35;
          const cy = 540 + Math.sin(angle) * dist * 0.85;
          const r = 6 + travel * 16;
          const color = BURST_PALETTE[i % BURST_PALETTE.length];
          const opacity = interpolate(travel, [0, 0.1, 0.9, 1.15], [0.2, 0.95, 0.95, 0.2]);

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
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px)`,
        }}
      >
        <div>no swipes, no bios,</div>
        <div>no &apos;let&apos;s circle back&apos;</div>
      </div>
    </AbsoluteFill>
  );
};
