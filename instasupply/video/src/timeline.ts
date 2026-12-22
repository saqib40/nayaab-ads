// Single source of timing truth — frame-accurate against actual trimmed video/public/audio/voice.wav @ 30 fps.

export const COMPOSITION_ID = "Video";
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const AROLL_FRAMES = 871; // 29.033 s trimmed A-roll
export const END_CARD_FRAMES = 60; // 2.000 s minimal brand end card
export const DURATION_IN_FRAMES = 931; // AROLL_FRAMES (871) + END_CARD_FRAMES (60) = 31.033 s

export type SceneDef = {
  id: string;
  from: number;
  durationInFrames: number;
  label: string;
};

export const scenes = [
  {id: "hook", from: 0, durationInFrames: 149, label: "Hook — 3 ways (0.00–4.97s)"},
  {id: "num3", from: 149, durationInFrames: 233, label: "#3 — Extra buy / garage (4.97–12.74s)"},
  {id: "num2", from: 382, durationInFrames: 237, label: "#2 — Finding suppliers (12.74–20.63s)"},
  {id: "num1", from: 619, durationInFrames: 163, label: "#1 — Supply runs (20.63–26.07s)"},
  {id: "pocket", from: 782, durationInFrames: 11, label: "Silent pocket (26.07–26.43s)"},
  {id: "reveal", from: 793, durationInFrames: 39, label: "Payoff — 1 App (26.43–27.74s)"},
  {id: "brandTag", from: 832, durationInFrames: 39, label: "Speaker tag — InstaSupply (27.74–29.03s)"},
  {id: "endCard", from: 871, durationInFrames: 60, label: "Minimal End Card (29.03–31.03s)"},
] as const satisfies readonly SceneDef[];

export type EditorialBreak = {
  id: "garage" | "suppliers" | "wages" | "oneApp";
  from: number;
  durationInFrames: number;
};

export const editorialBreaks: readonly EditorialBreak[] = [
  {id: "garage", from: 296, durationInFrames: 86},    // f296 "garage", f314 "That's money", f346 "taking up space"
  {id: "suppliers", from: 525, durationInFrames: 94}, // f525–f619 "just settle for 2 or 3 suppliers that they know."
  {id: "wages", from: 710, durationInFrames: 72},     // f710–f782 "You're paying two people to drive to the store."
  {id: "oneApp", from: 793, durationInFrames: 39},    // f793–f832 "One app fixes all three."
];

export type CaptionChunk = {
  from: number;
  to: number;
  words: Array<{text: string; accent?: "loss" | "green" | "invert"}>;
};

/**
 * Frame-accurate captions mapped directly from whisper output on trimmed voice.wav.
 * Hidden automatically during full-frame editorial breaks so graphics stay clean.
 */
export const captions: readonly CaptionChunk[] = [
  // Hook (0–149)
  {from: 2, to: 41, words: [{text: "three ways"}, {text: "contractors"}]},
  {from: 41, to: 65, words: [{text: "lose", accent: "loss"}, {text: "money", accent: "loss"}]},
  {from: 65, to: 99, words: [{text: "and you"}, {text: "probably"}]},
  {from: 99, to: 149, words: [{text: "did"}, {text: "#1", accent: "invert"}, {text: "today."}]},

  // #3 Setup (149–296; garage B-roll owns 296–382)
  {from: 149, to: 191, words: [{text: "so at"}, {text: "number three", accent: "invert"}]},
  {from: 191, to: 238, words: [{text: "the extra"}, {text: "buy"}]},
  {from: 238, to: 273, words: [{text: "just in"}, {text: "case."}]},
  {from: 273, to: 296, words: [{text: "go look in"}, {text: "your"}]},

  // #2 Setup (382–525; suppliers B-roll owns 525–619)
  {from: 382, to: 408, words: [{text: "at"}, {text: "number two", accent: "invert"}]},
  {from: 408, to: 461, words: [{text: "it's finding new"}, {text: "suppliers."}]},
  {from: 461, to: 486, words: [{text: "it's"}, {text: "HARD.", accent: "loss"}]},
  {from: 486, to: 525, words: [{text: "so most"}, {text: "contractors"}]},

  // #1 Setup (619–710; truck B-roll owns 710–782)
  {from: 619, to: 647, words: [{text: "and"}, {text: "number one", accent: "invert"}]},
  {from: 647, to: 710, words: [{text: "every supply"}, {text: "run's with a"}, {text: "helper."}]},

  // Brand tag (832–871) — top monochrome logo pill carries "InstaSupply" (no duplicate bottom caption!)
];

export type SfxCue = {
  id: string;
  file: "sfx_pop.wav" | "sfx_tick.wav" | "sfx_thud.wav" | "sfx_whoosh.wav" | "sfx_chime.wav" | "sfx_boom.wav";
  frame: number;
  volume: number;
};

export const sfxCues: readonly SfxCue[] = [
  {id: "hook-hit", file: "sfx_tick.wav", frame: 0, volume: 0.45},
  {id: "hook-money", file: "sfx_thud.wav", frame: 41, volume: 0.40},
  {id: "hook-1", file: "sfx_tick.wav", frame: 106, volume: 0.40},
  {id: "num3-pop", file: "sfx_pop.wav", frame: 149, volume: 0.54},
  {id: "num3-garage", file: "sfx_whoosh.wav", frame: 294, volume: 0.44},
  {id: "num3-money", file: "sfx_thud.wav", frame: 314, volume: 0.42},
  {id: "num3-space", file: "sfx_tick.wav", frame: 346, volume: 0.36},
  {id: "num2-pop", file: "sfx_pop.wav", frame: 382, volume: 0.54},
  {id: "num2-hard", file: "sfx_thud.wav", frame: 461, volume: 0.56},
  {id: "num2-break", file: "sfx_whoosh.wav", frame: 523, volume: 0.44},
  {id: "num1-pop", file: "sfx_pop.wav", frame: 619, volume: 0.60},
  {id: "num1-break", file: "sfx_whoosh.wav", frame: 708, volume: 0.46},
  {id: "num1-thud", file: "sfx_thud.wav", frame: 710, volume: 0.46},
  // Pocket silence: f782–f793 (zero SFX!)
  {id: "reveal-boom", file: "sfx_boom.wav", frame: 793, volume: 0.66},
  {id: "reveal-chime", file: "sfx_chime.wav", frame: 800, volume: 0.48},
  {id: "reveal-tick2", file: "sfx_tick.wav", frame: 808, volume: 0.38},
  {id: "reveal-tick3", file: "sfx_tick.wav", frame: 816, volume: 0.38},
  {id: "brand-wipe", file: "sfx_whoosh.wav", frame: 830, volume: 0.36},
  {id: "end-wipe", file: "sfx_whoosh.wav", frame: 869, volume: 0.32},
];

/**
 * Dynamic framing keyframes (kills 100% of drop ceiling seam: scale >= 1.24 anchored bottom-center).
 */
export function getCameraScale(frame: number): {scale: number; shiftY: number} {
  if (frame < 65) return {scale: 1.24, shiftY: 0};
  if (frame < 149) return {scale: 1.30, shiftY: 16}; // Hook conviction punch
  if (frame < 273) return {scale: 1.24, shiftY: 0};  // #3 setup
  if (frame < 296) return {scale: 1.30, shiftY: 18}; // "Go look in your..."
  if (frame < 408) return {scale: 1.24, shiftY: 0};  // #2 intro
  if (frame < 461) return {scale: 1.26, shiftY: 6};
  if (frame < 486) return {scale: 1.34, shiftY: 28}; // "It's hard." stark close-up
  if (frame < 525) return {scale: 1.25, shiftY: 2};
  if (frame < 647) return {scale: 1.28, shiftY: 12}; // #1 finger gesture
  if (frame < 710) return {scale: 1.25, shiftY: 2};
  return {scale: 1.24, shiftY: 0};                  // Reveal & smiling tag
}
