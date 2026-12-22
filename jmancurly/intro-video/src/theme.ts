import { loadFont } from "@remotion/google-fonts/Montserrat";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

export const theme = {
  fonts: {
    display: fontFamily,
  },
  colors: {
    bg: "#0B0C0E",
    white: "#FFFFFF",
    yellow: "#FFE14D", // single restrained accent (rules / round kicker)
    red: "#FF3B30",    // used ONLY for "CAPTAIN CLARK" & urgent end-state
    divider: "rgba(0, 0, 0, 0.85)",
  },
  shadows: {
    text: "0 4px 18px rgba(0, 0, 0, 0.90), 0 1px 4px rgba(0, 0, 0, 0.95)",
    title: "0 8px 34px rgba(0, 0, 0, 0.88), 0 2px 8px rgba(0, 0, 0, 0.92)",
    pov: "0 3px 14px rgba(0, 0, 0, 0.92), 0 1px 3px rgba(0, 0, 0, 0.95)",
  },
  spring: {
    snap: { damping: 20, stiffness: 300, mass: 0.75 },
    smooth: { damping: 24, stiffness: 190, mass: 1.0 },
  },
} as const;
