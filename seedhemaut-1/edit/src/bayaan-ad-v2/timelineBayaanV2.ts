export const BAYAAN_V2_ID = "BayaanAdV2";
export const BAYAAN_V2_FPS = 30;
export const BAYAAN_V2_WIDTH = 1920;
export const BAYAAN_V2_HEIGHT = 1080;
export const BAYAAN_V2_DURATION = 1050; // 35.000s (gives npm i bayaan 2.8s in the limelight)

export const bayaanV2Scenes = [
  {id: "s01", from: 0, durationInFrames: 94},     // 0.000 - 3.133s · Reference -> contact sheet pullback
  {id: "s02", from: 94, durationInFrames: 110},   // 3.133 - 6.800s · Classroom (beats lock)
  {id: "s03", from: 204, durationInFrames: 102},  // 6.800 - 10.200s · Split: Reference vs Render
  {id: "s04", from: 306, durationInFrames: 100},  // 10.200 - 13.533s · Bruness photographic letterforms
  {id: "s05", from: 406, durationInFrames: 92},   // 13.533 - 16.600s · School gate dusk
  {id: "s06", from: 498, durationInFrames: 24},   // 16.600 - 17.400s · Window bars ("ke kab gharwalo se")
  {id: "s07", from: 522, durationInFrames: 39},   // 17.400 - 18.700s · Animated 8x8 circle-matrix wave ("permission mile")
  {id: "s08", from: 561, durationInFrames: 90},   // 18.700 - 21.700s · Stepped B&W mic -> Crimson stage
  {id: "s09", from: 651, durationInFrames: 49},   // 21.700 - 23.333s · Cafe Droste nested loop
  {id: "s10", from: 700, durationInFrames: 141},  // 23.333 - 28.033s · Palette+zoom -> Full particle resolve
  {id: "s12", from: 841, durationInFrames: 62},   // 28.033 - 30.100s · Kerala multi-picture collage
  {id: "s13", from: 903, durationInFrames: 147},  // 30.100 - 35.000s · Stadium dim -> npm i bayaan hero outro
] as const;

export type BayaanV2SceneId = (typeof bayaanV2Scenes)[number]["id"];
