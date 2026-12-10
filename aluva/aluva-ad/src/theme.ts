import {Easing} from "remotion";
import {loadFont as loadInter} from "@remotion/google-fonts/Inter";
import {loadFont as loadNewsreader} from "@remotion/google-fonts/Newsreader";
import {loadFont as loadMono} from "@remotion/google-fonts/IBMPlexMono";
import {loadFont as loadPlusJakarta} from "@remotion/google-fonts/PlusJakartaSans";

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const newsreader = loadNewsreader("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

const newsreaderItalic = loadNewsreader("italic", {
  weights: ["400", "600"],
  subsets: ["latin"],
});

const mono = loadMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const plusJakarta = loadPlusJakarta("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

export const fonts = {
  sans: inter.fontFamily,
  serif: newsreader.fontFamily,
  serifItalic: newsreaderItalic.fontFamily,
  mono: mono.fontFamily,
  caption: plusJakarta.fontFamily,
} as const;

export const theme = {
  // Aluva Light + Vox Editorial Paper
  paperBg: "#F6F3EE",
  paperSurface: "#EBE6DE",
  paperCard: "#FFFFFF",
  paperInk: "#1E1A16",
  paperMuted: "#6A6158",
  paperRule: "#DDD4C8",

  // Aluva Dark + Vox Slate Workbench
  slateBg: "#10141C",
  slateSurface: "#1A2030",
  slateInk: "#EDE6DA",
  slateMuted: "#B3AA9E",
  slateRule: "#2C3344",

  // Signature Vox & Aluva Accents
  voxYellow: "#F5DC4B",
  voxYellowDeep: "#E2B15A",
  voxRed: "#C93B2F",
  nightBlue: "#3D5A80",
  skyBlue: "#9BB4D8",
  sand: "#E4D3B0",

  // Aluva Readiness Bands
  band: {
    greenLight: "#2F7A56",
    greenDark: "#7DCAA0",
    greenTint: "#E5F0E8",
    amberLight: "#A56B1F",
    amberDark: "#E2B15A",
    amberTint: "#F6EDDC",
    redLight: "#B23B30",
    redDark: "#E07A6A",
    redTint: "#F6E6E2",
  },

  // Measured Vox easings (fast ease-out settle, crisp ease-in-out wipes)
  easeOut: Easing.bezier(0.16, 1, 0.3, 1),
  easeInOut: Easing.bezier(0.65, 0, 0.35, 1),
} as const;

/** Quantizes frame to 15 fps ("animating on twos") for tactile Vox paper cutout motion. */
export const onTwos = (frame: number) => Math.floor(frame / 2) * 2;
