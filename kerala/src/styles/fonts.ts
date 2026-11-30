import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMalayalam} from '@remotion/google-fonts/NotoSansMalayalam';

const inter = loadInter('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const malayalam = loadMalayalam('normal', {
  weights: ['500', '700'],
  subsets: ['malayalam'],
});

export const FONT_SANS = inter.fontFamily;
export const FONT_ML = malayalam.fontFamily;
