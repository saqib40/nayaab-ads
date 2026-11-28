import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY, easeInOutCubic } from '../theme';

export const Scene12EngineeredToLeave: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A (0..68): Off-White -> "engineered purely to"
  if (frame < 68) {
    const enter = spring({ frame, fps, config: { damping: 18, stiffness: 170 } });
    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.offWhite,
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: FONT_FAMILY,
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: COLORS.black,
            opacity: enter,
            transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`,
          }}
        >
          engineered purely to
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B & C (68..205): Black -> huge stacked "trick you / into leaving / your PG."
  // then Sand circle + wireframe rings expand to fill screen with Sand
  const local = frame - 68;
  const textEnter = spring({ frame: local, fps, config: { damping: 18, stiffness: 160 } });
  const textOpacity =
    local < 58 ? textEnter : interpolate(local, [58, 78], [1, 0], { extrapolateRight: 'clamp' });

  const circleRise = spring({
    frame: Math.max(0, local - 52),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const expandT = easeInOutCubic((local - 102) / 34);
  const baseR = interpolate(circleRise, [0, 1], [0, 120]);
  const circleRadius = baseR + expandT * 1250;
  const circleY = interpolate(circleRise, [0, 1], [380, 0]) * (1 - expandT);

  const ringProgress = interpolate(local, [62, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      {/* Stacked display headline */}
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
          opacity: textOpacity,
          transform: `translateY(${interpolate(textEnter, [0, 1], [40, 0])}px)`,
        }}
      >
        <div>trick you</div>
        <div>into leaving</div>
        <div>your PG.</div>
      </div>

      {/* Spirograph wireframe rings + expanding Sand circle */}
      {local >= 50 && (
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0 }}
        >
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2 + ringProgress * Math.PI * 0.7;
            const orbitR = 95 * (1 - expandT);
            const cx = 960 + Math.cos(angle) * orbitR;
            const cy = 540 + Math.sin(angle) * orbitR;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={135}
                fill="none"
                stroke="rgba(204,196,181,0.32)"
                strokeWidth={1.5}
                opacity={1 - expandT}
              />
            );
          })}
          <circle cx={960} cy={540 + circleY} r={circleRadius} fill={COLORS.sand} />
        </svg>
      )}
    </AbsoluteFill>
  );
};
