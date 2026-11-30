import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, EASE_EXPO_OUT, EASE_SWISS, FONT_FAMILY, prog } from '../theme';

interface SwatchDef {
  name: string;
  bg: string;
  fg: string;
  meta: string[];
  width: number;
  height: number;
  isCircle?: boolean;
  delaySec: number;
}

const SWATCHES: SwatchDef[] = [
  {
    name: 'White',
    bg: COLORS.white,
    fg: COLORS.black,
    meta: ['Like your ceiling', 'HEX #FFFFFF'],
    width: 300,
    height: 700,
    delaySec: 0,
  },
  {
    name: 'Black',
    bg: COLORS.black,
    fg: COLORS.white,
    meta: ['Like your terminal', 'HEX #000000'],
    width: 300,
    height: 700,
    delaySec: 0.24,
  },
  {
    name: 'Poppy',
    bg: COLORS.poppy,
    fg: COLORS.white,
    meta: ['Mild panic', 'HEX #E03C39'],
    width: 300,
    height: 690,
    delaySec: 0.48,
  },
  {
    name: 'Sand',
    bg: COLORS.sand,
    fg: COLORS.black,
    meta: ['Your social battery', 'HEX #CCC4B5'],
    width: 300,
    height: 660,
    delaySec: 0.72,
  },
  {
    name: 'Sky Blue',
    bg: COLORS.skyBlue,
    fg: COLORS.black,
    meta: ['Unread texts', 'HEX #2DA8FF'],
    width: 300,
    height: 300,
    isCircle: true,
    delaySec: 0.96,
  },
];

export const Scene04Palette: React.FC = () => {
  const frame = useCurrentFrame();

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
          alignItems: 'flex-end',
          gap: 54,
          padding: '0 80px',
        }}
      >
        {SWATCHES.map((s) => {
          const pop = prog(frame, s.delaySec, s.delaySec + 0.35, EASE_SWISS);
          const stretch = prog(frame, s.delaySec + 0.15, s.delaySec + 0.85, EASE_EXPO_OUT);
          const textFade = prog(frame, s.delaySec + 0.45, s.delaySec + 0.85, EASE_SWISS);

          const currentHeight = s.isCircle
            ? s.width
            : interpolate(stretch, [0, 1], [s.width, s.height]);
          const scale = interpolate(pop, [0, 1], [0.2, 1]);

          return (
            <div
              key={s.name}
              style={{
                width: s.width,
                height: currentHeight,
                borderRadius: s.width / 2,
                backgroundColor: s.bg,
                color: s.fg,
                transform: `scale(${scale})`,
                transformOrigin: 'center bottom',
                opacity: interpolate(pop, [0, 0.25, 1], [0, 1, 1]),
                display: 'flex',
                flexDirection: 'column',
                justifyContent: s.isCircle ? 'center' : 'space-between',
                padding: s.isCircle ? '34px 28px' : '250px 36px 84px',
                boxSizing: 'border-box',
                textAlign: s.isCircle ? 'center' : 'left',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  fontSize: 42,
                  fontWeight: 600,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.05,
                  opacity: textFade,
                }}
              >
                {s.name}
              </div>
              <div
                style={{
                  marginTop: s.isCircle ? 14 : 0,
                  fontSize: s.isCircle ? 20 : 18,
                  fontWeight: 500,
                  lineHeight: 1.4,
                  opacity: textFade * 0.86,
                }}
              >
                {s.meta.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
