import {loadFont as loadInstrumentSerif} from "@remotion/google-fonts/InstrumentSerif";
import {loadFont as loadSpaceGrotesk} from "@remotion/google-fonts/SpaceGrotesk";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {lyricCuesV2, type SpanTone} from "../v2/lyricsV2";

const {fontFamily: spaceGrotesk} = loadSpaceGrotesk("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
});
const {fontFamily: instrumentSerifItalic} = loadInstrumentSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});

const toneColors: Record<SpanTone, string> = {
  base: "#e6dfd2",
  amber: "#f5c166",
  crimson: "#f46455",
};

/** Single readable text layer during speech: clean Hinglish captions at bottom safe area. */
export const CaptionsOnlyOverlay = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timeSec = frame / fps;

  const rawCue = lyricCuesV2.find(
    (cue) => timeSec >= cue.startSec && timeSec <= (cue.centered ? 32.18 : cue.endSec),
  );
  const activeCue = rawCue
    ? {
        ...rawCue,
        endSec: rawCue.centered ? 32.18 : rawCue.endSec,
      }
    : undefined;

  const fadeOutSec = activeCue?.centered ? 0.16 : 0.06;
  const opacity = activeCue
    ? interpolate(
        timeSec,
        [activeCue.startSec, activeCue.startSec + 0.08, activeCue.endSec - fadeOutSec, activeCue.endSec],
        [0, 1, 1, 0],
        {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
      )
    : 0;

  if (!activeCue) {
    return null;
  }

  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      {/* Subtle bottom scrim so captions stay legible over any visual */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 220,
          background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.78) 100%)",
          opacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          bottom: 56,
          textAlign: "center",
          fontFamily: spaceGrotesk,
          fontSize: 36,
          fontWeight: 500,
          lineHeight: 1.3,
          opacity,
          letterSpacing: "0.005em",
          textShadow: "0 2px 14px rgba(0,0,0,0.95), 0 0 24px rgba(0,0,0,0.85)",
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
                fontSize: span.italicSerif ? 44 : 36,
                fontWeight: span.italicSerif ? 400 : 500,
              }}
            >
              {span.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
