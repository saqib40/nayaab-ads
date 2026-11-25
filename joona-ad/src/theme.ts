import {Easing} from "remotion";
import {loadFont as loadDisplay} from "@remotion/google-fonts/InstrumentSerif";
import {loadFont as loadSans} from "@remotion/google-fonts/Manrope";
import {loadFont as loadIndic} from "@remotion/google-fonts/NotoSansDevanagari";

const display = loadDisplay("normal", {weights: ["400"], subsets: ["latin"]});
const sans = loadSans("normal", {weights: ["400", "500", "700"], subsets: ["latin"]});
const indic = loadIndic("normal", {weights: ["500", "700"], subsets: ["devanagari", "latin"]});

export const theme = {
  ink: "#27243A",
  paper: "#FDFCFF",
  accent: "#7160B5",
  muted: "#787487",
  line: "#E7E2F2",
  lavender: "#D7D1F2",
  violet: "#5543AE",
  peach: "#F1C3B2",
  black: "#121116",
  punch: ["#A51A70", "#B74634", "#4034AD", "#79368F"],
  punchGlow: ["#F172BB", "#F8A475", "#8B80ED", "#D688D1"],
  rail: ["#BD542F", "#668337", "#9C347D", "#5543AE"],
  surface: "rgba(255, 255, 255, 0.9)",
  shadow: "0 25px 80px rgba(82, 63, 139, 0.09)",
  display: display.fontFamily,
  sans: sans.fontFamily,
  indic: indic.fontFamily,
  ease: Easing.bezier(0.22, 1, 0.36, 1),
  exitEase: Easing.in(Easing.cubic),
  exits: {
    up: {x: 0, y: -260},
    left: {x: -360, y: 0},
    right: {x: 360, y: 0},
    still: {x: 0, y: 0},
  },
  spring: {damping: 28, stiffness: 110, mass: 1},
};
