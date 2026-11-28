export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = 1802;

export const COLORS = {
  white: '#FFFFFF',
  offWhite: '#F0EBE8',
  specimenBg: '#FDFDFD',
  black: '#000000',
  poppy: '#E03C39',
  sand: '#CCC4B5',
  sandLight: '#E3DFD9',
  skyBlue: '#38BDF8',
  skyBlueDeep: '#0EA5E9',
  mutedDark: '#4A4A4A',
  mutedGrey: '#6E6E6E',
} as const;

export const FONT_FAMILY = "'Inter', 'Noto Sans Kannada', sans-serif";

export const SCENE_FRAMES = {
  s01Start: 0,
  s01End: 84,
  s02Start: 84,
  s02End: 152,
  s03Start: 152,
  s03End: 220,
  s04Start: 220,
  s04End: 289,
  s05Start: 289,
  s05End: 357,
  s06Start: 357,
  s06End: 426,
  s07Start: 426,
  s07End: 597,
  s08Start: 597,
  s08End: 631,
  s09Start: 631,
  s09End: 768,
  s10Start: 768,
  s10End: 903,
  s11Start: 903,
  s11End: 1040,
  s12Start: 1040,
  s12End: 1245,
  s13Start: 1245,
  s13End: 1451,
  s14Start: 1451,
  s14End: 1518,
  s15Start: 1518,
  s15End: 1655,
  s16Start: 1655,
  s16End: 1802,
} as const;

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOutExpo = (t: number) => {
  const x = clamp01(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
};
