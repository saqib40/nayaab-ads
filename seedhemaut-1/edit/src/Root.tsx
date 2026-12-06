import {Composition} from "remotion";
import {MainBayaanAd} from "./bayaan-ad/MainBayaanAd";
import {
  BAYAAN_AD_DURATION,
  BAYAAN_AD_FPS,
  BAYAAN_AD_HEIGHT,
  BAYAAN_AD_ID,
  BAYAAN_AD_WIDTH,
} from "./bayaan-ad/timelineBayaan";
import {MainBayaanAdV2} from "./bayaan-ad-v2/MainBayaanAdV2";
import {
  BAYAAN_V2_DURATION,
  BAYAAN_V2_FPS,
  BAYAAN_V2_HEIGHT,
  BAYAAN_V2_ID,
  BAYAAN_V2_WIDTH,
} from "./bayaan-ad-v2/timelineBayaanV2";
import {Main} from "./Main";
import {COMPOSITION_ID, DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH} from "./timeline";
import {MainV2} from "./v2/MainV2";
import {
  V2_COMPOSITION_ID,
  V2_DURATION_IN_FRAMES,
  V2_FPS,
  V2_HEIGHT,
  V2_WIDTH,
} from "./v2/timelineV2";

export const Root = () => (
  <>
    <Composition
      id={COMPOSITION_ID}
      component={Main}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
    <Composition
      id={V2_COMPOSITION_ID}
      component={MainV2}
      durationInFrames={V2_DURATION_IN_FRAMES}
      fps={V2_FPS}
      width={V2_WIDTH}
      height={V2_HEIGHT}
    />
    <Composition
      id={BAYAAN_AD_ID}
      component={MainBayaanAd}
      durationInFrames={BAYAAN_AD_DURATION}
      fps={BAYAAN_AD_FPS}
      width={BAYAAN_AD_WIDTH}
      height={BAYAAN_AD_HEIGHT}
    />
    <Composition
      id={BAYAAN_V2_ID}
      component={MainBayaanAdV2}
      durationInFrames={BAYAAN_V2_DURATION}
      fps={BAYAAN_V2_FPS}
      width={BAYAAN_V2_WIDTH}
      height={BAYAAN_V2_HEIGHT}
    />
  </>
);
