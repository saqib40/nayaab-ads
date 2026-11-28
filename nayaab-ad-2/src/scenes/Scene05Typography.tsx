import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

export const Scene05Typography: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const subEnter = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  // 3 stacked sand circles drifting vertically
  const circleDrift = interpolate(frame, [0, 68], [30, -45]);
  const weightSwap = frame > 38 ? 'Bold' : frame > 19 ? 'Med' : 'Reg';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.specimenBg,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      {/* Left typography specimen */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          bottom: 84,
          width: 820,
          opacity: leftEnter,
          transform: `translateY(${interpolate(leftEnter, [0, 1], [32, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 92,
            fontWeight: 600,
            letterSpacing: '-0.04em',
            color: COLORS.black,
            lineHeight: 1,
            marginBottom: 18,
          }}
        >
          Inter
        </div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 400,
            letterSpacing: '-0.015em',
            color: COLORS.mutedDark,
            marginBottom: 24,
            opacity: subEnter,
          }}
        >
          For sentences you don&apos;t need an LLM to write.
        </div>
        <div
          style={{
            height: 1.5,
            width: `${interpolate(leftEnter, [0, 1], [0, 680])}px`,
            backgroundColor: COLORS.black,
            marginBottom: 28,
          }}
        />
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 36 }}>
          <span
            style={{
              fontSize: 228,
              fontWeight: 400,
              letterSpacing: '-0.04em',
              lineHeight: 0.85,
              color: COLORS.black,
            }}
          >
            Aa
          </span>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.32,
              color: COLORS.black,
              letterSpacing: '-0.01em',
            }}
          >
            <div style={{ fontWeight: 500 }}>ABCDEFGHIJKLM</div>
            <div style={{ fontWeight: 500 }}>NOPQRSTUVWXYZ</div>
            <div style={{ fontSize: 19, marginTop: 4 }}>abcdefghijklmnopqrstuvwxyz</div>
            <div style={{ fontSize: 32, marginTop: 2 }}>(.,!?:;-&apos;&amp;/)</div>
          </div>
        </div>
      </div>

      {/* Right stacked circles + giant specimen glyph */}
      <div
        style={{
          position: 'absolute',
          right: 250,
          top: -320 + circleDrift,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 540,
              height: 540,
              borderRadius: '50%',
              backgroundColor: COLORS.sandLight,
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          right: 170,
          top: '50%',
          transform: 'translateY(-52%)',
          fontSize: 380,
          fontWeight: weightSwap === 'Bold' ? 700 : weightSwap === 'Med' ? 500 : 400,
          letterSpacing: '-0.04em',
          color: COLORS.black,
          lineHeight: 1,
        }}
      >
        {weightSwap}
      </div>
    </AbsoluteFill>
  );
};
