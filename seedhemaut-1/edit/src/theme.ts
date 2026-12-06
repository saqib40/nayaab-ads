import {loadFont} from "@remotion/google-fonts/Inter";
import {Easing} from "remotion";
import type {SceneId} from "./timeline";

const {fontFamily} = loadFont("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});

export const palette: readonly string[] = [
  "#000000",
  "#1c1a21",
  "#2c2f3f",
  "#494859",
  "#59667e",
];

export const scenePalettes: Record<SceneId, readonly string[]> = {
  scene01: ["#060206", "#544553", "#211920", "#3f2d36"],
  scene02: ["#050306", "#232532", "#384052"],
  scene03: ["#050205", "#526487", "#1b1922", "#282c3d", "#3e455d"],
  scene04: ["#050206", "#363c4f", "#18171f", "#222633", "#4e5d78"],
  scene05: ["#050205", "#626e7e", "#211c22", "#2e2c35", "#4b4148"],
  scene06: ["#050205", "#2d2d38", "#5f697f", "#19161c", "#464c5b"],
  scene07: ["#060307", "#1c1d27", "#393c46"],
  scene08: ["#060307", "#191a22", "#2c3344", "#3c4b66"],
  scene09: ["#050306", "#2a2f42", "#18171f", "#3b4358"],
  scene10: ["#060306", "#1c1c23", "#5c6171", "#43414c"],
  scene11: ["#060307", "#1d1a23", "#495675", "#262a3c", "#363e57"],
  scene12: ["#060307", "#303444", "#19161c"],
  scene13: ["#060306", "#1c1b22", "#595d68"],
};

export const letterbox = {
  width: 720,
  height: 1280,
  windowTop: 370,
  windowHeight: 540,
  headerLeft: 40,
  headerTop: 218,
  headerFontSize: 32,
  captionBottomFromWindow: 22,
  captionFontSize: 19,
} as const;

export const theme = {
  background: "#000000",
  foreground: "#ffffff",
  captionColor: "#e2cf6d",
  tintOverlay: "rgba(18, 22, 36, 0.24)",
  footageFilter: "contrast(1.06) brightness(0.76) saturate(0.74)",
  display: fontFamily,
  sans: fontFamily,
  ease: Easing.bezier(0.22, 1, 0.36, 1),
  exitEase: Easing.in(Easing.cubic),
};
