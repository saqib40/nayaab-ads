import {Easing} from "remotion";
import {loadFont as loadBarlowCondensed} from "@remotion/google-fonts/BarlowCondensed";
import {loadFont as loadDMSerifDisplay} from "@remotion/google-fonts/DMSerifDisplay";
import {loadFont as loadInterTight} from "@remotion/google-fonts/InterTight";
import {loadFont as loadJetBrainsMono} from "@remotion/google-fonts/JetBrainsMono";

const barlowCondensed = loadBarlowCondensed("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin"],
});
const dmSerifItalic = loadDMSerifDisplay("italic", {
  weights: ["400"],
  subsets: ["latin"],
});
const dmSerif = loadDMSerifDisplay("normal", {
  weights: ["400"],
  subsets: ["latin"],
});
const interTightItalic = loadInterTight("italic", {
  weights: ["500", "600"],
  subsets: ["latin"],
});
const interTight = loadInterTight("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});
const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const theme = {
  // Pure disciplined InstaSupply palette (no 5th cream/yellow color!)
  // Brand rule: #167A4A green ONLY for live/positive/solved accents — NEVER on the logo/brand name.
  black: "#0A0A0A",
  white: "#FFFFFF",
  warmPaper: "#F2EDE3",
  green: "#167A4A",
  greenBright: "#25B36E",
  loss: "#E03A2D",
  inkMuted: "#A5A096",
  inkDim: "#6E6A63",
  surfaceDark: "#141413",

  // Unified typography system (2 hero + 1 caption/utility pair):
  display: `${barlowCondensed.fontFamily}, Helvetica, Arial, sans-serif`,
  condensed: `${barlowCondensed.fontFamily}, Helvetica, Arial, sans-serif`,
  serif: `${dmSerif.fontFamily}, Georgia, serif`,
  serifItalic: `${dmSerifItalic.fontFamily}, Georgia, serif`,
  sans: `${interTight.fontFamily}, Helvetica, Arial, sans-serif`,
  captionItalic: `${interTightItalic.fontFamily}, Helvetica, Arial, sans-serif`,
  mono: `${jetBrainsMono.fontFamily}, monospace`,

  easeOut: Easing.bezier(0.16, 1, 0.3, 1),
  easeInOut: Easing.bezier(0.65, 0, 0.35, 1),
};

export const safe = {
  top: 140,
  bottom: 295,
  side: 56,
};
