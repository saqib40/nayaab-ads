import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile} from "remotion";
import {BayaanOverlay} from "./BayaanOverlay";
import {BayaanOutroScene, ShowcaseGridScene, StageClip} from "./BayaanStage";
import {bayaanScenes, type BayaanSceneId} from "./timelineBayaan";

type SingleClipId = Exclude<BayaanSceneId, "b08" | "b10" | "b12" | "b13">;

const singleClips: Record<SingleClipId, {clipFile: string; zoomFrom?: number; zoomTo?: number; playbackRate?: number}> = {
  b01: {clipFile: "bayaan-clips/c01_sm_open.mp4", zoomFrom: 1.0, zoomTo: 1.04},
  b02: {clipFile: "bayaan-clips/c02_sm_class.mp4", zoomFrom: 1.03, zoomTo: 1.0},
  b03: {clipFile: "bayaan-clips/c03_joona.mp4", zoomFrom: 1.0, zoomTo: 1.03, playbackRate: 0.65},
  b04: {clipFile: "bayaan-clips/c04_nayaab_grid.mp4", zoomFrom: 1.0, zoomTo: 1.03},
  b05: {clipFile: "bayaan-clips/c05_kerala.mp4", zoomFrom: 1.0, zoomTo: 1.04},
  b06: {clipFile: "bayaan-clips/c06_viceland.mp4", zoomFrom: 1.0, zoomTo: 1.04},
  b07: {clipFile: "bayaan-clips/c07_bruness_but.mp4", zoomFrom: 1.0, zoomTo: 1.04},
  b09: {clipFile: "bayaan-clips/c09_cafe_montage.mp4", zoomFrom: 1.0, zoomTo: 1.03},
  b11: {clipFile: "bayaan-clips/c11_ring.mp4", zoomFrom: 1.0, zoomTo: 1.05},
};

export const MainBayaanAd = () => (
  <AbsoluteFill style={{backgroundColor: "#050507"}}>
    {bayaanScenes.map((scene) => {
      if (scene.id === "b08") {
        return (
          <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames} name="b08 · bruness -> sm red">
            <AbsoluteFill>
              <Sequence from={0} durationInFrames={43}>
                <StageClip clipFile="bayaan-clips/c08a_bruness_type.mp4" durationInFrames={43} zoomFrom={1.0} zoomTo={1.04} />
              </Sequence>
              <Sequence from={43} durationInFrames={scene.durationInFrames - 43}>
                <StageClip clipFile="bayaan-clips/c08b_sm_red.mp4" durationInFrames={scene.durationInFrames - 43} zoomFrom={1.0} zoomTo={1.05} />
              </Sequence>
            </AbsoluteFill>
          </Sequence>
        );
      }

      if (scene.id === "b10") {
        return (
          <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames} name="b10 · droste -> particles">
            <AbsoluteFill>
              <Sequence from={0} durationInFrames={50}>
                <StageClip clipFile="bayaan-clips/c10a_droste.mp4" durationInFrames={50} zoomFrom={1.0} zoomTo={1.04} />
              </Sequence>
              <Sequence from={50} durationInFrames={scene.durationInFrames - 50}>
                <StageClip clipFile="bayaan-clips/c10b_particles.mp4" durationInFrames={scene.durationInFrames - 50} zoomFrom={1.0} zoomTo={1.03} playbackRate={0.72} />
              </Sequence>
            </AbsoluteFill>
          </Sequence>
        );
      }

      if (scene.id === "b12") {
        return (
          <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames} name="b12 · 2x2 showcase grid">
            <ShowcaseGridScene durationInFrames={scene.durationInFrames} />
          </Sequence>
        );
      }

      if (scene.id === "b13") {
        return (
          <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames} name="b13 · bayaan outro">
            <BayaanOutroScene />
          </Sequence>
        );
      }

      const cfg = singleClips[scene.id];
      return (
        <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames} name={scene.id}>
          <StageClip {...cfg} durationInFrames={scene.durationInFrames} />
        </Sequence>
      );
    })}

    <BayaanOverlay />

    <Sequence from={0} durationInFrames={967}>
      <Audio src={staticFile("audio/DObeY2LkteC.mp3")} />
    </Sequence>
  </AbsoluteFill>
);
