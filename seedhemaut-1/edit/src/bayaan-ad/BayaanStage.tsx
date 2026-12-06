import {loadFont as loadInstrumentSerif} from "@remotion/google-fonts/InstrumentSerif";
import {loadFont as loadJetBrainsMono} from "@remotion/google-fonts/JetBrainsMono";
import {AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from "remotion";
import {stageBox} from "./timelineBayaan";

const {fontFamily: instrumentSerif} = loadInstrumentSerif("normal", {
  weights: ["400"],
  subsets: ["latin"],
});
const {fontFamily: instrumentSerifItalic} = loadInstrumentSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});
const {fontFamily: jetbrainsMono} = loadJetBrainsMono("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
});

export type StageClipProps = {
  clipFile: string;
  durationInFrames: number;
  zoomFrom?: number;
  zoomTo?: number;
  playbackRate?: number;
  filter?: string;
};

export const StageClip = ({
  clipFile,
  durationInFrames,
  zoomFrom = 1.0,
  zoomTo = 1.03,
  playbackRate = 1,
  filter = "contrast(1.04) brightness(0.95)",
}: StageClipProps) => {
  const frame = useCurrentFrame();
  const scale = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [zoomFrom, zoomTo],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );

  return (
    <div
      style={{
        position: "absolute",
        top: stageBox.top,
        left: 0,
        width: stageBox.width,
        height: stageBox.height,
        overflow: "hidden",
        backgroundColor: "#050507",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <OffthreadVideo
        src={staticFile(clipFile)}
        muted
        playbackRate={playbackRate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
          filter,
        }}
      />
    </div>
  );
};

export const ShowcaseGridScene = ({durationInFrames}: {durationInFrames: number}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tiles = [
    "bayaan-clips/c12_g1_joona.mp4",
    "bayaan-clips/c12_g2_kerala.mp4",
    "bayaan-clips/c12_g3_bruness.mp4",
    "bayaan-clips/c12_g4_sm.mp4",
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: stageBox.top,
        left: 0,
        width: stageBox.width,
        height: stageBox.height,
        overflow: "hidden",
        backgroundColor: "#050507",
        borderTop: "1px solid rgba(255,255,255,0.10)",
        borderBottom: "1px solid rgba(255,255,255,0.10)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          width: "100%",
          height: "100%",
          gap: 3,
          backgroundColor: "#14141a",
          transform: `scale(${scale})`,
        }}
      >
        {tiles.map((file) => (
          <div key={file} style={{overflow: "hidden", backgroundColor: "#050507"}}>
            <OffthreadVideo
              src={staticFile(file)}
              muted
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export const BayaanOutroScene = () => {
  const frame = useCurrentFrame();

  // Frames 0..36 (30.10..31.30s): dark stardust settles smoothly into pure obsidian black
  const videoOpacity = interpolate(frame, [0, 22, 38], [0.9, 0.35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Frames 30..100 (31.18..33.43s): ultra-minimal centered question + npm install line
  const questionOpacity = interpolate(frame, [30, 42, 92, 100], [0, 1, 1, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cmdOpacity = interpolate(frame, [44, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#050507"}}>
      <div
        style={{
          position: "absolute",
          top: stageBox.top,
          left: 0,
          width: stageBox.width,
          height: stageBox.height,
          overflow: "hidden",
          backgroundColor: "#050507",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div style={{width: "100%", height: "100%", opacity: videoOpacity}}>
          <OffthreadVideo
            src={staticFile("bayaan-clips/c13_points.mp4")}
            muted
            playbackRate={0.72}
            style={{width: "100%", height: "100%", objectFit: "cover"}}
          />
        </div>

        {/* Ultra-minimal centered outro */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 64px",
            textAlign: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              fontFamily: instrumentSerif,
              fontSize: 64,
              lineHeight: 1.15,
              color: "#f5efe2",
              opacity: questionOpacity,
              textShadow: "0 4px 24px rgba(0,0,0,0.95)",
            }}
          >
            what are you{" "}
            <span
              style={{
                fontFamily: instrumentSerifItalic,
                fontStyle: "italic",
                color: "#f46455",
              }}
            >
              waiting
            </span>{" "}
            for?
          </div>

          <div
            style={{
              opacity: cmdOpacity,
              fontFamily: jetbrainsMono,
              fontSize: 22,
              color: "rgba(245, 193, 102, 0.9)",
              letterSpacing: "0.02em",
            }}
          >
            npm install bayaan
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
