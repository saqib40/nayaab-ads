import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile} from "remotion";
import {theme} from "../theme";
import {ClipSceneV2, type ClipSceneV2Props} from "./ClipSceneV2";
import {LetterboxOverlayV2} from "./LetterboxOverlayV2";
import {v2Scenes, type V2SceneId} from "./timelineV2";

type SceneVisualConfig = Omit<ClipSceneV2Props, "durationInFrames">;

const sceneVisuals: Record<Exclude<V2SceneId, "scene08">, SceneVisualConfig> = {
  scene01: {clipFile: "clips/scene01.mp4", zoomFrom: 1.0, zoomTo: 1.04},
  scene02: {
    clipFile: "clips/scene02_v2.mp4",
    zoomFrom: 1.03,
    zoomTo: 1.0,
    playbackRate: 0.48,
    extraBrightness: 0.96,
  },
  scene03: {clipFile: "clips/scene03.mp4", zoomFrom: 1.0, zoomTo: 1.05, panY: -6},
  scene04: {clipFile: "clips/scene04.mp4", zoomFrom: 1.02, zoomTo: 1.06},
  scene05: {
    clipFile: "clips/scene05.mp4",
    zoomFrom: 1.0,
    zoomTo: 1.04,
    playbackRate: 0.85,
  },
  scene06: {
    clipFile: "clips/scene06.mp4",
    zoomFrom: 1.0,
    zoomTo: 1.05,
    panY: -4,
    playbackRate: 0.9,
  },
  scene07: {clipFile: "clips/scene07.mp4", zoomFrom: 1.04, zoomTo: 1.1, blurPx: 6},
  scene09: {
    clipFile: "clips/scene09.mp4",
    zoomFrom: 1.0,
    zoomTo: 1.05,
    extraBrightness: 0.94,
  },
  scene10: {clipFile: "clips/scene10_v2.mp4", zoomFrom: 1.0, zoomTo: 1.04},
  scene11: {clipFile: "clips/scene11.mp4", zoomFrom: 1.02, zoomTo: 1.06},
  scene12: {
    clipFile: "clips/scene12.mp4",
    zoomFrom: 1.0,
    zoomTo: 1.06,
    playbackRate: 0.85,
  },
  scene13: {
    clipFile: "clips/scene13_v2.mp4",
    zoomFrom: 1.0,
    zoomTo: 1.05,
    dimOut: true,
    extraBrightness: 1.08,
  },
};

const SCENE08_SPLIT_FRAME = 43; // snaps to 20.133s internal cut

export const MainV2 = () => (
  <AbsoluteFill style={{background: theme.background}}>
    {v2Scenes.map((scene) => {
      if (scene.id === "scene08") {
        return (
          <Sequence
            key={scene.id}
            from={scene.from}
            durationInFrames={scene.durationInFrames}
            name="scene08 · spark"
          >
            <AbsoluteFill>
              <Sequence from={0} durationInFrames={SCENE08_SPLIT_FRAME}>
                <ClipSceneV2
                  clipFile="clips/scene08a.mp4"
                  durationInFrames={SCENE08_SPLIT_FRAME}
                  zoomFrom={1.0}
                  zoomTo={1.06}
                  stepIntervalFrames={5}
                />
              </Sequence>
              <Sequence
                from={SCENE08_SPLIT_FRAME}
                durationInFrames={scene.durationInFrames - SCENE08_SPLIT_FRAME}
              >
                <ClipSceneV2
                  clipFile="clips/scene08b.mp4"
                  durationInFrames={scene.durationInFrames - SCENE08_SPLIT_FRAME}
                  zoomFrom={1.0}
                  zoomTo={1.05}
                  isRedSpark
                />
              </Sequence>
            </AbsoluteFill>
          </Sequence>
        );
      }

      const cfg = sceneVisuals[scene.id];
      return (
        <Sequence
          key={scene.id}
          from={scene.from}
          durationInFrames={scene.durationInFrames}
          name={scene.id}
        >
          <ClipSceneV2 {...cfg} durationInFrames={scene.durationInFrames} />
        </Sequence>
      );
    })}

    <LetterboxOverlayV2 />

    {/* Spoken audio spine (32.23s) followed by 1.2s silent lingering hold */}
    <Sequence from={0} durationInFrames={967}>
      <Audio src={staticFile("audio/DObeY2LkteC.mp3")} />
    </Sequence>
  </AbsoluteFill>
);
