import { interpolate } from 'remotion';

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION_SECONDS = 56;
export const TOTAL_FRAMES = DURATION_SECONDS * FPS; // 3360

export const s = (seconds: number): number => Math.round(seconds * FPS);

export const COLORS = {
  lightCenter: '#DCD6DA',
  lightEdge: '#CBC5C9',
  darkCenter: '#231E22',
  darkEdge: '#1A1519',
  darkInk: '#241F23',
  lightInk: '#EAE6E9',
};

export const FONT_FAMILY =
  '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const prog = (frame: number, startSec: number, endSec: number): number => {
  const start = startSec * FPS;
  const end = endSec * FPS;
  if (end <= start) return frame >= end ? 1 : 0;
  return clamp01((frame - start) / (end - start));
};

export const easeInOutSine = (t: number): number =>
  -(Math.cos(Math.PI * t) - 1) / 2;

export const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeInOutQuart = (t: number): number =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

export const easeInCubic = (t: number): number => t * t * t;

export const easeOutQuart = (t: number): number => 1 - Math.pow(1 - t, 4);

export const easeOutQuint = (t: number): number => 1 - Math.pow(1 - t, 5);

export const easeOutExpo = (t: number): number =>
  t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const rangeOpacity = (
  frame: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number,
): number => {
  const fIn = interpolate(frame, [s(inStart), s(inEnd)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fOut = interpolate(frame, [s(outStart), s(outEnd)], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return fIn * fOut;
};

/** Deterministic pseudo-random generator in [0, 1) */
export const createRng = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
};
