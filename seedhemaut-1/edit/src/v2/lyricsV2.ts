export type SpanTone = "base" | "amber" | "crimson";

export type LyricSpan = {
  text: string;
  tone?: SpanTone;
  italicSerif?: boolean;
};

export type LyricCueV2 = {
  spans: readonly LyricSpan[];
  startSec: number;
  endSec: number;
  centered?: boolean;
};

/**
 * Editorial Hinglish lyric cues for DirectorsCut:
 * - base: warm bone (#dcd5c7) in Space Grotesk
 * - amber: warm amber-gold (#f4be64) in Instrument Serif italic for key doubts
 * - crimson: Seedhe Maut scarlet (#f25f50) in Instrument Serif italic for the core spark
 */
export const lyricCuesV2: readonly LyricCueV2[] = [
  {
    spans: [
      {text: "shuruaat "},
      {text: "Seedhe Maut", tone: "crimson", italicSerif: true},
      {text: " se nahi hoti"},
    ],
    startSec: 1.35,
    endSec: 3.10,
  },
  {
    spans: [{text: "shuruaat", tone: "amber", italicSerif: true}],
    startSec: 4.34,
    endSec: 5.30,
  },
  {
    spans: [
      {text: "shuruaat hoti hai ek "},
      {text: "sawal", tone: "amber", italicSerif: true},
      {text: " se"},
    ],
    startSec: 5.74,
    endSec: 6.80,
  },
  {
    spans: [{text: "toh sawal pucha jaata hai ki"}],
    startSec: 8.95,
    endSec: 10.32,
  },
  {
    spans: [
      {text: "abey kis cheez ka "},
      {text: "wait", tone: "amber", italicSerif: true},
      {text: " kar rahe ho?"},
    ],
    startSec: 10.35,
    endSec: 11.85,
  },
  {
    spans: [
      {text: "kis cheez ka "},
      {text: "intezar", tone: "amber", italicSerif: true},
      {text: " hai?"},
    ],
    startSec: 12.35,
    endSec: 13.52,
  },
  {
    spans: [
      {text: "shayad tu "},
      {text: "wait", tone: "amber", italicSerif: true},
      {text: " kar raha hai sahi mauke ka"},
    ],
    startSec: 14.12,
    endSec: 16.58,
  },
  {
    spans: [
      {text: "ke kab gharwalo se "},
      {text: "permission", tone: "amber", italicSerif: true},
      {text: " mile"},
    ],
    startSec: 16.60,
    endSec: 18.14,
  },
  {
    spans: [{text: "taaki tu wo kar sake jo"}],
    startSec: 18.18,
    endSec: 19.20,
  },
  {
    spans: [
      {text: "tereko zindagi mei "},
      {text: "humesha se karna hai", tone: "crimson", italicSerif: true},
    ],
    startSec: 19.21,
    endSec: 20.90,
  },
  {
    spans: [
      {text: "ya tu "},
      {text: "wait", tone: "amber", italicSerif: true},
      {text: " kar raha hai"},
    ],
    startSec: 21.75,
    endSec: 22.85,
  },
  {
    spans: [
      {text: "ya tu wait kar raha hai "},
      {text: "inspiration", tone: "amber", italicSerif: true},
      {text: " ka?"},
    ],
    startSec: 22.86,
    endSec: 24.55,
  },
  {
    spans: [
      {text: "apne "},
      {text: "mental state", tone: "amber", italicSerif: true},
      {text: " ke sahi hone ka?"},
    ],
    startSec: 25.20,
    endSec: 27.02,
  },
  {
    spans: [
      {text: "duniya se kisi tareeke ke "},
      {text: "ishaare", tone: "amber", italicSerif: true},
      {text: " ka?"},
    ],
    startSec: 27.84,
    endSec: 30.08,
  },
  {
    spans: [
      {text: "what are you "},
      {text: "waiting", tone: "crimson", italicSerif: true},
      {text: " for?"},
    ],
    startSec: 31.18,
    endSec: 33.30,
    centered: true,
  },
];
