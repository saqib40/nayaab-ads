import { Easing, interpolate } from 'remotion';

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = 3604; // 60.067s @ 60fps

export const f = (seconds: number): number => Math.round(seconds * FPS);

/** Exact Livingbridge Swiss palette + Sky Blue accent */
export const COLORS = {
  white: '#FFFFFF',
  offWhite: '#F0EBE8',
  specimenBg: '#FDFDFD',
  black: '#000000',
  pureBlack: '#000000',
  poppy: '#E03C39',
  sand: '#CCC4B5',
  sandLight: '#E3DFD9',
  skyBlue: '#2DA8FF',
  mutedDark: '#4A4A4A',
  mutedGrey: '#6E6E6E',
} as const;

export const FONT_FAMILY = "'Inter', 'Noto Sans Kannada', sans-serif";

export const SCENE_FRAMES = {
  s01Start: 0,
  s01End: 168,     // 2.80s
  s02Start: 168,
  s02End: 304,     // 5.07s
  s03Start: 304,
  s03End: 440,     // 7.33s
  s04Start: 440,
  s04End: 578,     // 9.63s
  s05Start: 578,
  s05End: 714,     // 11.90s
  s06Start: 714,
  s06End: 852,     // 14.20s
  s07Start: 852,
  s07End: 1194,    // 19.90s
  s08Start: 1194,
  s08End: 1262,    // 21.03s
  s09Start: 1262,
  s09End: 1536,    // 25.60s
  s10Start: 1536,
  s10End: 1806,    // 30.10s
  s11Start: 1806,
  s11End: 2080,    // 34.67s
  s12Start: 2080,
  s12End: 2490,    // 41.50s
  s13Start: 2490,
  s13End: 2902,    // 48.37s
  s14Start: 2902,
  s14End: 3036,    // 50.60s
  s15Start: 3036,
  s15End: 3310,    // 55.17s
  s16Start: 3310,
  s16End: 3604,    // 60.07s
} as const;

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const EASE_SWISS = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.76, 0, 0.24, 1);
export const EASE_POP = Easing.bezier(0.22, 1.25, 0.36, 1);
export const EASE_EXPO_OUT = Easing.out(Easing.exp);

export const prog = (
  frame: number,
  startSec: number,
  endSec: number,
  easing: (t: number) => number = EASE_SWISS
): number => {
  const start = startSec * FPS;
  const end = endSec * FPS;
  if (end <= start) return frame >= end ? 1 : 0;
  return interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
};
