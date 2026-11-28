import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_IN_OUT, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

const TITLE = 'Inter';

export const Scene05Typography: React.FC = () => {
  const frame = useCurrentFrame();

  const charCount = Math.min(TITLE.length, Math.floor(prog(frame, 0.05, 0.55, EASE_SWISS) * TITLE.length) + 1);
  const subEnter = prog(frame, 0.55, 1.05, EASE_SWISS);
  const ruleGrow = prog(frame, 0.25, 0.95, EASE_IN_OUT);
  const specimenRise = prog(frame, 0.2, 0.8, EASE_SWISS);

  const circleDrift = interpolate(frame, [0, 136], [55, -75]);
  const weightSwap = frame > 88 ? 'Bold' : frame > 44 ? 'Med' : 'Reg';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.specimenBg,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 72,
          bottom: 84,
          width: 840,
        }}
      >
        <div
          style={{
            fontSize: 92,
            fontWeight: 600,
            letterSpacing: '-0.04em',
            color: COLORS.black,
            lineHeight: 1,
            marginBottom: 16,
          }}
        >
          {TITLE.slice(0, charCount)}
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
            width: `${interpolate(ruleGrow, [0, 1], [0, 720])}px`,
            backgroundColor: COLORS.black,
            marginBottom: 28,
          }}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 36,
            opacity: specimenRise,
            transform: `translateY(${interpolate(specimenRise, [0, 1], [28, 0])}px)`,
          }}
        >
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
