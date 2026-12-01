export const FPS = 30;
export const beats: number[] = [];

export const motion = {
  entrance: 0.78,
  emphasisEntrance: 0.48,
  quickEntrance: 0.34,
  wordStagger: 0.085,
  letterStagger: 0.035,
  exit: 0.42,
  maxExitShare: 0.2,
  keyPress: 0.38,
  keyStagger: 0.06,
  cursorBlink: 0.5,
  duckRamp: 0.4,
  musicFadeOut: 0.8,
  haloCycle: 6.4,
  haloTurn: 28,
  morphHold: 0.3,
  titleTravel: 0.65,
  titleOverscale: 1.65,
  namePanShare: 0.62,
  railEntrance: 0.4,
  railStagger: 0.08,
  colorHold: 0.85,
  colorBlend: 0.75,
  fieldDrift: 8,
};

export const interaction = {
  keyMorph: [0.12, 0.5],
  fieldExpand: [0.28, 0.72],
  appChanges: [0.36, 0.68],
  dictation: [0.16, 0.88],
  selection: [0.06, 0.24],
  rewrite: [0.62, 0.9],
  doneTyping: 0.3,
};

export const release = {
  downloadUrl: "[DOWNLOAD URL]",
  memoryMb: 50 as number | null,
  approved: false,
};

export const demo = {
  demo1: {mediaOffset: 0, playbackDuration: 8.5},
  demo2: {mediaOffset: 0, playbackDuration: 6.4},
};

export const sceneData = {
  hook: {
    duration: 8,
    cues: [0, 2, 4.1, 5.5],
  },
  reveal: {
    duration: 7,
    cues: [0, 3.2, 5.4],
  },
  negatives: {
    duration: 6,
    cues: [0, 1.4, 2.8, 4.2],
  },
  demo1: {
    duration: 16,
    cues: [0, 2.5, 11, 12.7, 14.1],
  },
  trust: {
    duration: 4,
    cues: [0, 2.3],
  },
  demo2: {
    duration: 9,
    cues: [0, 1.65, 3.3, 6.4],
  },
  montage: {
    duration: 5,
    cues: [0, 0.55, 1.1, 1.65, 2.2, 2.85],
  },
  close: {
    duration: 5,
    cues: [0, 0.72, 1.44, 2.3],
  },
} satisfies Record<string, {duration: number; cues: number[]}>;

export type SceneId = keyof typeof sceneData;
export type CutId = "Main60" | "Cut30" | "Cut15" | "HookReveal";
type CutScene = {id: SceneId; duration?: number; cues?: number[]};

const cuts: Record<CutId, CutScene[]> = {
  Main60: [
    {id: "hook"}, {id: "reveal"}, {id: "negatives"}, {id: "demo1"},
    {id: "trust"}, {id: "demo2"}, {id: "montage"}, {id: "close"},
  ],
  Cut30: [
    {id: "hook", duration: 5},
    {id: "reveal", duration: 4, cues: [0, 2.4, 3.35]},
    {id: "negatives", duration: 3, cues: [0, 1, 2]},
    {id: "demo1", duration: 12, cues: [0, 1.5, 8, 9.5, 10.5]},
    {id: "close", duration: 6},
  ],
  Cut15: [
    {id: "hook", duration: 4},
    {id: "reveal", duration: 4, cues: [0, 2.4, 3.35]},
    {id: "demo1", duration: 2, cues: [-1, -1, -1, -1, 0]},
    {id: "close", duration: 5},
  ],
  HookReveal: [{id: "hook"}, {id: "reveal"}],
};

export const toFrames = (seconds: number, fps = FPS) => Math.round(seconds * fps);

export function nearestBeat(seconds: number, map = beats): number {
  if (!map.length) return seconds;
  if (map.some((beat) => !Number.isFinite(beat) || beat < 0)) {
    throw new Error("Beat timestamps must be finite, non-negative seconds.");
  }
  return map.reduce((nearest, beat) =>
    Math.abs(beat - seconds) < Math.abs(nearest - seconds) ? beat : nearest,
  );
}

export type SceneTiming = {
  id: SceneId;
  start: number;
  duration: number;
  cues: number[];
};

export function getTimeline(cut: CutId, map = beats): SceneTiming[] {
  let start = 0;
  let plannedEnd = 0;
  const entries = cuts[cut];
  const total = entries.reduce((sum, entry) => sum + (entry.duration ?? sceneData[entry.id].duration), 0);
  return entries.map((entry, index) => {
    const source = sceneData[entry.id];
    const targetDuration = entry.duration ?? source.duration;
    plannedEnd += targetDuration;
    const end = index === entries.length - 1 ? total : toFrames(Math.min(
      total - (entries.length - index - 1) / FPS,
      Math.max(start + 1 / FPS, nearestBeat(plannedEnd, map)),
    )) / FPS;
    const duration = end - start;
    const rawCues = entry.cues
      ? entry.cues.map((cue) => cue < 0 ? cue : cue * duration / targetDuration)
      : source.cues.map((cue) => cue * duration / source.duration);
    const cues = rawCues.map((cue) => cue < 0 ? cue : Math.min(
      duration - 1 / FPS,
      Math.max(0, nearestBeat(start + cue, map) - start),
    ));
    const scene = {id: entry.id, start, duration, cues};
    start = end;
    return scene;
  });
}

export const cutDuration = (cut: CutId) =>
  getTimeline(cut).reduce((sum, scene) => sum + scene.duration, 0);

export function activeCue(frame: number, scene: SceneTiming, fps = FPS): number {
  let index = -1;
  scene.cues.forEach((cue, i) => {
    if (cue >= 0 && frame >= toFrames(cue, fps)) index = i;
  });
  return index;
}

export function demoWindow(scene: SceneTiming) {
  if (scene.id !== "demo1" && scene.id !== "demo2") return null;
  if (scene.cues[1] < 0) return null;
  const config = demo[scene.id];
  const start = scene.id === "demo1" ? scene.cues[1] : scene.cues[0];
  const end = scene.id === "demo1" ? scene.cues[2] : scene.cues[3];
  return {start, duration: Math.min(config.playbackDuration, end - start)};
}

export function musicVolume(
  frame: number,
  windows: {start: number; duration: number}[],
  fps = FPS,
  durationInFrames?: number,
): number {
  const time = frame / fps;
  let volume = 0.75;
  for (const window of windows) {
    const end = window.start + window.duration;
    if (time < window.start - motion.duckRamp || time > end + motion.duckRamp) continue;
    const mix = Math.min(
      1,
      (time - window.start + motion.duckRamp) / motion.duckRamp,
      (end + motion.duckRamp - time) / motion.duckRamp,
    );
    volume = Math.min(volume, 0.75 - 0.55 * Math.max(0, mix));
  }
  const fade = durationInFrames === undefined ? 1 : Math.max(0, Math.min(
    1,
    (durationInFrames - 1 - frame) / Math.max(1, toFrames(motion.musicFadeOut, fps)),
  ));
  return volume * fade;
}
