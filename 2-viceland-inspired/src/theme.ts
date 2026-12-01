import { loadFont as loadArchivo } from "@remotion/google-fonts/Archivo";
import { loadFont as loadArchivoBlack } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadKannada } from "@remotion/google-fonts/NotoSansKannada";
import { loadFont as loadDevanagari } from "@remotion/google-fonts/NotoSansDevanagari";
import { loadFont as loadTamil } from "@remotion/google-fonts/NotoSansTamil";
import { loadFont as loadArabic } from "@remotion/google-fonts/NotoSansArabic";

const archivo = loadArchivo("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

const archivoBlack = loadArchivoBlack("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700", "900"],
  subsets: ["latin"],
});

const kannada = loadKannada("normal", {
  weights: ["700", "900"],
  subsets: ["kannada"],
});

const devanagari = loadDevanagari("normal", {
  weights: ["700", "900"],
  subsets: ["devanagari"],
});

const tamil = loadTamil("normal", {
  weights: ["700", "900"],
  subsets: ["tamil"],
});

const arabic = loadArabic("normal", {
  weights: ["700"],
  subsets: ["arabic"],
});

export const vicelandTheme = {
  colors: {
    // Exact newsprint paper & charcoal ink sampled from Viceland Montage via ffmpeg
    paper: "#EDF1EC",
    paperAlt: "#EFF4F4",
    ink: "#080E07",
    inkSoft: "#1A1F19",
    white: "#FFFFFF",
    black: "#000000",
    // Surgical Nayaab brand accent for trust/CTA punch
    nayaabOrange: "#FF6B2B",
  },
  fonts: {
    wordmark: `${archivoBlack.fontFamily}, ${archivo.fontFamily}, "Helvetica Neue", Helvetica, Arial, sans-serif`,
    display: `${archivo.fontFamily}, ${inter.fontFamily}, "Helvetica Neue", Helvetica, Arial, sans-serif`,
    body: `${inter.fontFamily}, "Helvetica Neue", Helvetica, Arial, sans-serif`,
    multiScript: `${archivo.fontFamily}, ${kannada.fontFamily}, ${devanagari.fontFamily}, ${tamil.fontFamily}, ${arabic.fontFamily}, sans-serif`,
  },
} as const;
