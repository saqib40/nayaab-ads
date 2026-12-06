export const V2_COMPOSITION_ID = "DirectorsCut";
export const V2_FPS = 30;
export const V2_WIDTH = 720;
export const V2_HEIGHT = 1280;
export const V2_DURATION_IN_FRAMES = 1003; // 33.433s (includes +1.2s lingering tail)

export type V2SceneTiming = {
  id: string;
  from: number;
  durationInFrames: number;
};

/** Vocal-snapped cut timeline for the Director's Cut. */
export const v2Scenes = [
  {id: "scene01", from: 0, durationInFrames: 94},     // 0.000 - 3.133s
  {id: "scene02", from: 94, durationInFrames: 110},   // 3.133 - 6.800s (snaps right after "ek sawal se.")
  {id: "scene03", from: 204, durationInFrames: 102},  // 6.800 - 10.200s
  {id: "scene04", from: 306, durationInFrames: 100},  // 10.200 - 13.533s (holds through "intezar hai?")
  {id: "scene05", from: 406, durationInFrames: 92},   // 13.533 - 16.600s
  {id: "scene06", from: 498, durationInFrames: 46},   // 16.600 - 18.133s (holds through "permission mile")
  {id: "scene07", from: 544, durationInFrames: 17},   // 18.133 - 18.700s
  {id: "scene08", from: 561, durationInFrames: 90},   // 18.700 - 21.700s (split @ 43f = 20.133s)
  {id: "scene09", from: 651, durationInFrames: 49},   // 21.700 - 23.333s
  {id: "scene10", from: 700, durationInFrames: 111},  // 23.333 - 27.033s
  {id: "scene11", from: 811, durationInFrames: 30},   // 27.033 - 28.033s
  {id: "scene12", from: 841, durationInFrames: 62},   // 28.033 - 30.100s (holds through "ishaare ka?")
  {id: "scene13", from: 903, durationInFrames: 100},  // 30.100 - 33.433s (1s silence + question + tail)
] as const satisfies readonly V2SceneTiming[];

export type V2SceneId = (typeof v2Scenes)[number]["id"];
