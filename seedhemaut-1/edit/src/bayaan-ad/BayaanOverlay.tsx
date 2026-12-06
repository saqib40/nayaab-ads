import {loadFont as loadInstrumentSerif} from "@remotion/google-fonts/InstrumentSerif";
import {loadFont as loadJetBrainsMono} from "@remotion/google-fonts/JetBrainsMono";
import {loadFont as loadSpaceGrotesk} from "@remotion/google-fonts/SpaceGrotesk";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {lyricCuesV2, type SpanTone} from "../v2/lyricsV2";
import {cliTelemetry, stageBox} from "./timelineBayaan";

const {fontFamily: spaceGrotesk} = loadSpaceGrotesk("normal", {
  weights: ["400", "500", "700"],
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

const toneColors: Record<SpanTone, string> = {
  base: "#ded7c9",
  amber: "#f5c166",
  crimson: "#f46455",
};

export const BayaanOverlay = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timeSec = frame / fps;

  // Hide lower subtitle for the final centered outro cue (rendered inside BayaanOutroScene)
  const activeCue = lyricCuesV2.find(
    (cue) => !cue.centered && timeSec >= cue.startSec && timeSec <= cue.endSec,
  );

  const captionOpacity = activeCue
    ? interpolate(
        timeSec,
        [activeCue.startSec, activeCue.startSec + 0.06, activeCue.endSec - 0.06, activeCue.endSec],
        [0, 1, 1, 0],
        {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
      )
    : 0;

  const activeCli = cliTelemetry.find(
    (t) => timeSec >= t.startSec && timeSec < t.endSec,
  );

  const cliOpacity = activeCli
    ? interpolate(
        timeSec,
        [activeCli.startSec, activeCli.startSec + 0.15, activeCli.endSec - 0.15, activeCli.endSec],
        [0, 1, 1, 0],
        {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
      )
    : 0;

  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      {/* Top quiet brand + live Bayaan CLI telemetry bar */}
      {activeCli ? (
        <div
          style={{
            position: "absolute",
            left: 54,
            right: 54,
            top: stageBox.top - 96,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: cliOpacity,
          }}
        >
          <div
            style={{
              fontFamily: spaceGrotesk,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "rgba(255,255,255,0.82)",
            }}
          >
            bayaan<span style={{color: "#f46455"}}>.</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 4,
              fontFamily: jetbrainsMono,
            }}
          >
            <div style={{fontSize: 18, color: "rgba(222,215,201,0.78)"}}>
              {activeCli.command}
            </div>
            <div
              style={{
                fontSize: 16,
                color: activeCli.ok ? "#6ee7b7" : "rgba(245,193,102,0.85)",
              }}
            >
              {activeCli.output}
            </div>
          </div>
        </div>
      ) : null}

      {/* Editorial Hinglish subtitle cleanly anchored below stage */}
      {activeCue ? (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            top: stageBox.top + stageBox.height + 54,
            textAlign: "center",
            fontFamily: spaceGrotesk,
            fontSize: 30,
            fontWeight: 500,
            lineHeight: 1.3,
            opacity: captionOpacity,
            letterSpacing: "0.005em",
          }}
        >
          {activeCue.spans.map((span, idx) => {
            const tone = span.tone ?? "base";
            return (
              <span
                key={idx}
                style={{
                  color: toneColors[tone],
                  fontFamily: span.italicSerif ? instrumentSerifItalic : spaceGrotesk,
                  fontStyle: span.italicSerif ? "italic" : "normal",
                  fontSize: span.italicSerif ? 37 : 30,
                  fontWeight: span.italicSerif ? 400 : 500,
                }}
              >
                {span.text}
              </span>
            );
          })}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
