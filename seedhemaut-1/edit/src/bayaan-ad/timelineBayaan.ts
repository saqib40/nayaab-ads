export const BAYAAN_AD_ID = "BayaanAd";
export const BAYAAN_AD_FPS = 30;
export const BAYAAN_AD_WIDTH = 1080;
export const BAYAAN_AD_HEIGHT = 1920;
export const BAYAAN_AD_DURATION = 1003; // 33.433s

export const stageBox = {
  width: 1080,
  height: 675,
  top: 610,
} as const;

export type BayaanSceneTiming = {
  id: string;
  from: number;
  durationInFrames: number;
};

export const bayaanScenes = [
  {id: "b01", from: 0, durationInFrames: 94},     // 0.000 - 3.133s · Seedhe Maut dusk
  {id: "b02", from: 94, durationInFrames: 110},   // 3.133 - 6.800s · Classroom
  {id: "b03", from: 204, durationInFrames: 102},  // 6.800 - 10.200s · Joona UI
  {id: "b04", from: 306, durationInFrames: 100},  // 10.200 - 13.533s · Nayaab circle grid
  {id: "b05", from: 406, durationInFrames: 92},   // 13.533 - 16.600s · Kerala collage
  {id: "b06", from: 498, durationInFrames: 46},   // 16.600 - 18.133s · Viceland kinetic type
  {id: "b07", from: 544, durationInFrames: 17},   // 18.133 - 18.700s · Bruness "lekin...."
  {id: "b08", from: 561, durationInFrames: 90},   // 18.700 - 21.700s · Bruness -> Seedhe Maut red
  {id: "b09", from: 651, durationInFrames: 49},   // 21.700 - 23.333s · Nayaab Ad3 event UI
  {id: "b10", from: 700, durationInFrames: 111},  // 23.333 - 27.033s · Droste -> Particles
  {id: "b11", from: 811, durationInFrames: 30},   // 27.033 - 28.033s · Nayaab ribbon/ring
  {id: "b12", from: 841, durationInFrames: 62},   // 28.033 - 30.100s · 2x2 showcase grid
  {id: "b13", from: 903, durationInFrames: 100},  // 30.100 - 33.433s · 4 points -> Bayaan end card
] as const satisfies readonly BayaanSceneTiming[];

export type BayaanSceneId = (typeof bayaanScenes)[number]["id"];

export type CliTelemetry = {
  startSec: number;
  endSec: number;
  command: string;
  output: string;
  ok?: boolean;
};

export const cliTelemetry: readonly CliTelemetry[] = [
  {
    startSec: 0,
    endSec: 10.2,
    command: "$ bayaan analyze ref.mp4 --fps 8",
    output: "258 frames · 13 scenes · 77 beats",
  },
  {
    startSec: 10.2,
    endSec: 21.7,
    command: "$ bayaan new video --from-ref ref",
    output: "recreating 1:1 → improvising",
  },
  {
    startSec: 21.7,
    endSec: 30.1,
    command: "$ bayaan check",
    output: "32 windows · score 0.180 · OK",
    ok: true,
  },
];
