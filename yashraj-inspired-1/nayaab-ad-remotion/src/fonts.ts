import {loadFont as loadPlusJakarta} from '@remotion/google-fonts/PlusJakartaSans';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadInstrumentSerif} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as loadDancingScript} from '@remotion/google-fonts/DancingScript';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';

const jakarta = loadPlusJakarta('normal', {
  weights: ['400', '600', '700', '800'],
  subsets: ['latin'],
});

const anton = loadAnton('normal', {
  weights: ['400'],
  subsets: ['latin'],
});

const instrumentSerif = loadInstrumentSerif('italic', {
  weights: ['400'],
  subsets: ['latin'],
});

const dancingScript = loadDancingScript('normal', {
  weights: ['700'],
  subsets: ['latin'],
});

const inter = loadInter('normal', {
  weights: ['400', '500', '600'],
  subsets: ['latin'],
});

export const FONTS = {
  heading: jakarta.fontFamily,
  impact: anton.fontFamily,
  serifItalic: instrumentSerif.fontFamily,
  script: dancingScript.fontFamily,
  body: inter.fontFamily,
};
