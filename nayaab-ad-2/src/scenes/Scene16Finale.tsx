import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_IN_OUT, EASE_SWISS, FONT_FAMILY, prog } from '../theme';
import { NayaabMark } from '../components/NayaabMark';

export const Scene16Finale: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase A (0..118f): Outward word reveal from period -> "we're back." (matches trans_sheet_3 row 6!)
  if (frame < 118) {
    const w3 = prog(frame, 0.05, 0.35, EASE_SWISS);
    const w2 = prog(frame, 0.25, 0.58, EASE_SWISS);
    const w1 = prog(frame, 0.45, 0.85, EASE_SWISS);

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
            display: 'flex',
            alignItems: 'baseline',
            gap: 14,
            fontSize: 56,
            fontWeight: 500,
            letterSpacing: '-0.025em',
            color: COLORS.black,
          }}
        >
          <span
            style={{
              opacity: w1,
              transform: `translateX(${interpolate(w1, [0, 1], [16, 0])}px)`,
            }}
          >
            we&apos;re
          </span>
          <span>
            <span
              style={{
                fontStyle: 'italic',
                opacity: w2,
                transform: `translateY(${interpolate(w2, [0, 1], [10, 0])}px)`,
                display: 'inline-block',
              }}
            >
              back
            </span>
            <span style={{ color: COLORS.poppy, opacity: w3 }}>.</span>
          </span>
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B (118..294f): Minimal Swiss finale matching sec_058–sec_060!
  const local = frame - 118;
  const markEnter = prog(local, 0.05, 0.55, EASE_SWISS);
  const lockup = prog(local, 0.65, 1.45, EASE_IN_OUT);
  const taglineEnter = prog(local, 1.25, 1.85, EASE_SWISS);

  const markX = interpolate(lockup, [0, 1], [106, 0]);
  const wordClip = interpolate(lockup, [0.15, 1], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wordSlide = interpolate(lockup, [0, 1], [-18, 0]);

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
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 16,
            opacity: interpolate(markEnter, [0, 0.3, 1], [0, 1, 1]),
            transform: `scale(${interpolate(markEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          <div style={{ transform: `translateX(${markX}px)` }}>
            <NayaabMark fontSize={52} color={COLORS.black} />
          </div>
          <div
            style={{
              overflow: 'hidden',
              clipPath: `inset(0 ${wordClip}% 0 0)`,
              transform: `translateX(${wordSlide}px)`,
            }}
          >
            <span
              style={{
                fontSize: 54,
                fontWeight: 600,
                letterSpacing: '-0.035em',
                color: COLORS.black,
                lineHeight: 1,
                display: 'inline-block',
              }}
            >
              Nayaab
            </span>
          </div>
        </div>

        <div
          style={{
            fontSize: 18,
            fontWeight: 400,
            letterSpacing: '-0.01em',
            color: COLORS.mutedDark,
            opacity: interpolate(taglineEnter, [0, 0.3, 1], [0, 1, 1]),
            transform: `translateY(${interpolate(taglineEnter, [0, 1], [8, 0])}px)`,
          }}
        >
          Proof that other humans still exist.
        </div>
      </div>
    </AbsoluteFill>
  );
};
