import "./index.css";
import { Composition } from "remotion";
import { VicelandNayaabAd } from "./VicelandNayaabAd";
import timelineData from "./timelineData.json";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VicelandNayaab-16x9"
        component={VicelandNayaabAd}
        durationInFrames={timelineData.totalFrames}
        fps={timelineData.fps}
        width={1920}
        height={1080}
      />
      <Composition
        id="VicelandNayaab-9x16"
        component={VicelandNayaabAd}
        durationInFrames={timelineData.totalFrames}
        fps={timelineData.fps}
        width={1080}
        height={1920}
      />
    </>
  );
};
