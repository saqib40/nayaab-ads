export const COMPOSITION_ID = "AluvaDemo";
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export type SceneTiming = {
  id: string;
  label: string;
  chapter: string;
  from: number;
  durationInFrames: number;
  refRange: readonly [number, number];
};

// Frame counts match exact normalized clip durations at 30 fps so no video runs past EOF.
export const scenes = [
  {
    id: "act01",
    label: "The Recovery Gap",
    chapter: "01 / THE GAP",
    from: 0,
    durationInFrames: 474, // clip1.mp4 = 15.80s
    refRange: [0, 15.8],
  },
  {
    id: "act02",
    label: "Gold Standard: PVT",
    chapter: "02 / THE SCIENCE",
    from: 474,
    durationInFrames: 780, // clip2.mp4 = 26.00s
    refRange: [15.8, 41.8],
  },
  {
    id: "act03a",
    label: "60s Protocol: PVT & Go/No-Go",
    chapter: "03 / 60s PROTOCOL",
    from: 1254,
    durationInFrames: 155, // pvt_dots.mp4 = 5.23s (157f)
    refRange: [41.8, 46.97],
  },
  {
    id: "act03b",
    label: "PERCLOS & On-Device Privacy",
    chapter: "04 / EYE TELEMETRY",
    from: 1409,
    durationInFrames: 465, // clip3.mp4 = 15.50s
    refRange: [46.97, 62.47],
  },
  {
    id: "act04",
    label: "Personal Baseline & Device Parity",
    chapter: "05 / BASELINE",
    from: 1874,
    durationInFrames: 591, // clip5.mp4 = 19.70s
    refRange: [62.47, 82.17],
  },
  {
    id: "act05",
    label: "Athlete Mode Outcomes",
    chapter: "06 / ATHLETE MODE",
    from: 2465,
    durationInFrames: 471, // clip6.mp4 = 15.70s
    refRange: [82.17, 97.87],
  },
  {
    id: "act06",
    label: "Duty Mode: Loco Pilot",
    chapter: "07 / DUTY MODE",
    from: 2936,
    durationInFrames: 600, // clip7.mp4 = 20.00s
    refRange: [97.87, 117.87],
  },
  {
    id: "act07",
    label: "Aluva End Card",
    chapter: "ALUVA",
    from: 3536,
    durationInFrames: 130, // 4.33s outro
    refRange: [117.87, 122.2],
  },
] as const satisfies readonly SceneTiming[];

export type SceneId = (typeof scenes)[number]["id"];

export const DURATION_IN_FRAMES = scenes.reduce((acc, s) => acc + s.durationInFrames, 0);

// 108 BPM beat grid in 30 fps frames (beat every 16.667 frames)
export const BPM = 108;
export const BEAT_FRAMES = (60 / BPM) * FPS;
export const beats: readonly number[] = Array.from(
  {length: Math.floor(DURATION_IN_FRAMES / BEAT_FRAMES)},
  (_, i) => Math.round(i * BEAT_FRAMES),
);

export const toFrames = (seconds: number, fps = FPS) => Math.round(seconds * fps);
export const toSeconds = (frame: number, fps = FPS) => frame / fps;
