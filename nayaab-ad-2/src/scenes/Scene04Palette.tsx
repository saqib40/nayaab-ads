import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

interface SwatchDef {
  name: string;
  caption: string;
  bg: string;
  fg: string;
  meta: string[];
  height: number;
  width: number;
  isCircle?: boolean;
  delay: number;
}

const SWATCHES: SwatchDef[] = [
  {
    name: 'White',
    caption: 'Like your ceiling',
    bg: COLORS.white,
    fg: COLORS.black,
    meta: ['Like your ceiling', 'HEX #FFFFFF'],
    width: 300,
    height: 700,
    delay: 0,
  },
  {
    name: 'Black',
    caption: 'Like your terminal',
    bg: COLORS.black,
    fg: COLORS.white,
    meta: ['Like your terminal', 'HEX #000000'],
    width: 300,
    height: 700,
    delay: 8,
  },
  {
    name: 'Poppy',
    caption: 'Mild panic',
    bg: COLORS.poppy,
    fg: COLORS.white,
    meta: ['Mild panic', 'HEX #E03C39'],
    width: 300,
    height: 690,
    delay: 16,
  },
  {
    name: 'Sand',
    caption: 'Your social battery',
    bg: COLORS.sand,
    fg: COLORS.black,
    meta: ['Your social battery', 'HEX #CCC4B5'],
    width: 300,
    height: 660,
    delay: 24,
  },
  {
    name: 'Sky Blue',
    caption: 'Unread texts',
    bg: COLORS.skyBlue,
    fg: COLORS.black,
    meta: ['Unread texts', 'HEX #38BDF8'],
    width: 300,
    height: 300,
    isCircle: true,
    delay: 32,
  },
];

export const Scene04Palette: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
          const p = spring({
            frame: Math.max(0, frame - s.delay),
            fps,
            config: { damping: 16, stiffness: 170 },
          });
          const translateY = interpolate(p, [0, 1], [140, 0]);
          const scale = s.isCircle ? interpolate(p, [0, 1], [0.4, 1]) : 1;

          return (
            <div
              key={s.name}
              style={{
                width: s.width,
                height: s.height,
                borderRadius: s.width / 2,
                backgroundColor: s.bg,
                color: s.fg,
                transform: `translateY(${translateY}px) scale(${scale})`,
                opacity: interpolate(p, [0, 0.25, 1], [0, 1, 1]),
                display: 'flex',
                flexDirection: 'column',
                justifyContent: s.isCircle ? 'center' : 'space-between',
                padding: s.isCircle ? '34px 28px' : '250px 36px 84px',
                boxSizing: 'border-box',
                textAlign: s.isCircle ? 'center' : 'left',
              }}
            >
              <div
                style={{
                  fontSize: s.isCircle ? 42 : 44,
                  fontWeight: 600,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.05,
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
                  opacity: 0.86,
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
