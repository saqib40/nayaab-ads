import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile} from "remotion";
import {CaptionsOnlyOverlay} from "./CaptionsOnlyOverlay";
import {
  CircleMatrixScene,
  ContactSheetRevealScene,
  FullBleedClip,
  MinimalOutroScene,
  PaletteZoomScene,
  SplitCompareScene,
} from "./ScenesBayaanV2";
import {bayaanV2Scenes} from "./timelineBayaanV2";

export const MainBayaanAdV2 = () => (
  <AbsoluteFill style={{backgroundColor: "#050507"}}>
    {bayaanV2Scenes.map((scene) => {
      switch (scene.id) {
        case "s01":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <ContactSheetRevealScene durationInFrames={scene.durationInFrames} />
            </Sequence>
          );
        case "s02":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <FullBleedClip
                clipFile="bayaan-v2-clips/v2_sm_class.mp4"
                durationInFrames={scene.durationInFrames}
                zoomFrom={1.03}
                zoomTo={1.0}
                playbackRate={0.48}
                filter="grayscale(0.88) contrast(1.12) brightness(0.78)"
              />
            </Sequence>
          );
        case "s03":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <SplitCompareScene durationInFrames={scene.durationInFrames} />
            </Sequence>
          );
        case "s04":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <FullBleedClip
                clipFile="bayaan-v2-clips/v2_bruness.mp4"
                durationInFrames={scene.durationInFrames}
                zoomFrom={1.0}
                zoomTo={1.04}
                filter="contrast(1.06) brightness(0.92)"
              />
            </Sequence>
          );
        case "s05":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <FullBleedClip
                clipFile="bayaan-v2-clips/v2_sm_gate.mp4"
                durationInFrames={scene.durationInFrames}
                playbackRate={0.85}
                filter="grayscale(0.88) contrast(1.14) brightness(0.76)"
              />
            </Sequence>
          );
        case "s06":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <FullBleedClip
                clipFile="bayaan-v2-clips/v2_sm_bars.mp4"
                durationInFrames={scene.durationInFrames}
                filter="grayscale(0.88) contrast(1.14) brightness(0.78)"
              />
            </Sequence>
          );
        case "s07":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <CircleMatrixScene durationInFrames={scene.durationInFrames} />
            </Sequence>
          );
        case "s08":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <AbsoluteFill>
                <Sequence from={0} durationInFrames={43}>
                  <FullBleedClip
                    clipFile="bayaan-v2-clips/v2_sm_mic.mp4"
                    durationInFrames={43}
                    stepIntervalFrames={5}
                    filter="grayscale(0.92) contrast(1.16) brightness(0.78)"
                  />
                </Sequence>
                <Sequence from={43} durationInFrames={scene.durationInFrames - 43}>
                  <FullBleedClip
                    clipFile="bayaan-v2-clips/v2_sm_red.mp4"
                    durationInFrames={scene.durationInFrames - 43}
                    filter="contrast(1.16) brightness(0.88) saturate(1.25)"
                  />
                </Sequence>
              </AbsoluteFill>
            </Sequence>
          );
        case "s09":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <FullBleedClip
                clipFile="bayaan-v2-clips/v2_droste.mp4"
                durationInFrames={scene.durationInFrames}
                filter="grayscale(0.45) contrast(1.08) brightness(0.84)"
              />
            </Sequence>
          );
        case "s10":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <AbsoluteFill>
                <Sequence from={0} durationInFrames={36}>
                  <PaletteZoomScene durationInFrames={36} />
                </Sequence>
                <Sequence from={36} durationInFrames={scene.durationInFrames - 36}>
                  <FullBleedClip
                    clipFile="bayaan-v2-clips/v2_particles_dark.mp4"
                    durationInFrames={scene.durationInFrames - 36}
                    playbackRate={1.2}
                    filter="contrast(1.12) brightness(0.92)"
                  />
                </Sequence>
              </AbsoluteFill>
            </Sequence>
          );
        case "s12":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <FullBleedClip
                clipFile="bayaan-v2-clips/v2_kerala_collage.mp4"
                durationInFrames={scene.durationInFrames}
                zoomFrom={1.0}
                zoomTo={1.03}
                playbackRate={1.35}
                filter="contrast(1.05) brightness(0.88)"
              />
            </Sequence>
          );
        case "s13":
          return (
            <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
              <MinimalOutroScene />
            </Sequence>
          );
      }
    })}

    <CaptionsOnlyOverlay />

    <Sequence from={0} durationInFrames={967}>
      <Audio src={staticFile("audio/DObeY2LkteC.mp3")} />
    </Sequence>
  </AbsoluteFill>
);
