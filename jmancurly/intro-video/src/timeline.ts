export const COMPOSITION_ID = "BackroomsIntro";
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 60;
export const DURATION_S = 60;
export const DURATION_IN_FRAMES = DURATION_S * FPS; // 3600 frames exact

export const f = (seconds: number) => Math.round(seconds * FPS);

export const ACTS = {
  coldOpen: { from: f(0.0), duration: f(7.1) },        // 0.00  -> 7.10s  (426f)
  rules: { from: f(7.1), duration: f(19.28) },         // 7.10  -> 26.38s (1157f)
  castStakes: { from: f(26.38), duration: f(7.95) },   // 26.38 -> 34.33s (477f) — full clean vo_5 "total."!
  comedyLaunch: { from: f(34.33), duration: f(25.67) },// 34.33 -> 60.00s (1540f)
} as const;
