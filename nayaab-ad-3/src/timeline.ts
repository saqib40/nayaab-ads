import data from './timelineData.json';

export const FPS = data.fps;
export const TOTAL_FRAMES = data.totalFrames;

export const SCENES = {
  hook: { start: 0, end: 90 },
  theMove: { start: 90, end: 210 },
  wrongFits: { start: 210, end: 330 },
  discovery: { start: 330, end: 450 },
  vibeCheck: { start: 450, end: 600 },
  comicChat: { start: 600, end: 720 },
  trustHabit: { start: 720, end: 900 },
  hesitation: { start: 900, end: 990 },
  hostTurn: { start: 990, end: 1230 },
  payoff: { start: 1230, end: 1410 },
  endCard: { start: 1410, end: 1560 },
} as const;

export interface TypeSegment {
  startFrame: number;
  endFrame: number;
  text: string;
  mode: 'type' | 'backspace';
}

export const TYPING_EVENTS: TypeSegment[] = data.typingEvents as TypeSegment[];
export const CLICK_FRAMES: readonly number[] = data.clickFrames;
export const CHIME_FRAMES: readonly number[] = data.chimeFrames;
