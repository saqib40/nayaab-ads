/**
 * Direct port of Nayaab's design tokens from:
 * - mobile/constants/themes/monochrome.ts
 * - mobile/constants/themes/dark.ts
 */

export const LightColors = {
  background: '#FFFFFF',
  surface: '#FAFAFA',
  surfaceMuted: '#F4F4F5',
  primary: '#000000',
  text: '#000000',
  accent: '#737373',
  border: '#000000',
  borderSubtle: '#E5E5E5',
  inputBackground: '#FFFFFF',
  pillBg: 'rgba(0, 0, 0, 0.04)',
} as const;

export const DarkColors = {
  background: '#000000',
  surface: '#0A0A0A',
  surfaceMuted: '#171717',
  primary: '#FFFFFF',
  text: '#F5F5F5',
  accent: '#8A8A8A',
  border: '#737373',
  borderSubtle: '#262626',
  inputBackground: '#000000',
  pillBg: 'rgba(255, 255, 255, 0.08)',
} as const;

export type ThemeColors = typeof LightColors | typeof DarkColors;

export const BorderRadius = {
  sm: 8,
  md: 10,
  lg: 12,
  full: 9999,
} as const;

export const Shadows = {
  card: '0 4px 20px rgba(0, 0, 0, 0.08)',
  cardElevated: '0 12px 36px rgba(0, 0, 0, 0.12)',
  darkCard: '0 8px 32px rgba(255, 255, 255, 0.06)',
} as const;
