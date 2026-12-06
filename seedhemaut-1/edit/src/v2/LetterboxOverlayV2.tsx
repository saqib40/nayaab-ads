import {loadFont as loadInstrumentSerif} from "@remotion/google-fonts/InstrumentSerif";
import {loadFont as loadSpaceGrotesk} from "@remotion/google-fonts/SpaceGrotesk";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {letterbox, theme} from "../theme";
import {lyricCuesV2, type SpanTone} from "./lyricsV2";

const {fontFamily: spaceGrotesk} = loadSpaceGrotesk("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

const {fontFamily: instrumentSerif} = loadInstrumentSerif("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

const {fontFamily: instrumentSerifItalic} = loadInstrumentSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});

const toneColors: Record<SpanTone, string> = {
  base: "#ded7c9",
  amber: "#f5c166",
  crimson: "#f46455",
};

export const LetterboxOverlayV2 = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timeSec = frame / fps;

  const activeCue = lyricCuesV2.find(
    (cue) => timeSec >= cue.startSec && timeSec <= cue.endSec,
  );

  const captionOpacity = activeCue
    ? interpolate(
        timeSec,
        [
          activeCue.startSec,
          activeCue.startSec + (activeCue.centered ? 0.25 : 0.06),
          activeCue.endSec - (activeCue.centered ? 0.35 : 0.06),
          activeCue.endSec,
        ],
        [0, 1, 1, 0],
        {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
      )
    : 0;

  const outroScale = activeCue?.centered
    ? interpolate(
        timeSec,
        [activeCue.startSec, activeCue.endSec],
        [0.985, 1.02],
        {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
      )
    : 1;

  const bottomBarTop = letterbox.windowTop + letterbox.windowHeight;
  const bottomBarHeight = letterbox.height - bottomBarTop;
  const centerY = letterbox.windowTop + letterbox.windowHeight / 2 - 22;

  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      {/* Clean top letterbox bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: letterbox.width,
          height: letterbox.windowTop,
          backgroundColor: theme.background,
        }}
      />

      {/* Clean bottom letterbox bar */}
      <div
        style={{
          position: "absolute",
          top: bottomBarTop,
          left: 0,
          width: letterbox.width,
          height: bottomBarHeight,
          backgroundColor: theme.background,
        }}
      />

      {/* Editorial typography subtitles & centered serif outro */}
      {activeCue ? (
        <div
          style={{
            position: "absolute",
            left: 34,
            right: 34,
            top: activeCue.centered
              ? centerY
              : bottomBarTop - letterbox.captionBottomFromWindow - 30,
            textAlign: "center",
            fontFamily: activeCue.centered ? instrumentSerif : spaceGrotesk,
            fontSize: activeCue.centered ? 38 : 20,
            fontWeight: activeCue.centered ? 400 : 500,
            lineHeight: 1.25,
            opacity: captionOpacity,
            transform: activeCue.centered ? `scale(${outroScale})` : undefined,
            letterSpacing: activeCue.centered ? "0.015em" : "0.005em",
            textShadow:
              "0 2px 8px rgba(0, 0, 0, 0.96), 0 0 18px rgba(0, 0, 0, 0.88)",
          }}
        >
          {activeCue.spans.map((span, idx) => {
            const tone = span.tone ?? "base";
            const color = activeCue.centered && tone === "base"
              ? "#f5efe2"
              : toneColors[tone];

            return (
              <span
                key={idx}
                style={{
                  color,
                  fontFamily: span.italicSerif
                    ? instrumentSerifItalic
                    : activeCue.centered
                      ? instrumentSerif
                      : spaceGrotesk,
                  fontStyle: span.italicSerif ? "italic" : "normal",
                  fontSize: span.italicSerif
                    ? activeCue.centered
                      ? 41
                      : 25
                    : undefined,
                  fontWeight: span.italicSerif ? 400 : activeCue.centered ? 400 : 500,
                  textShadow:
                    tone === "crimson"
                      ? "0 0 18px rgba(244, 100, 85, 0.42), 0 2px 8px rgba(0, 0, 0, 0.96)"
                      : tone === "amber"
                        ? "0 0 14px rgba(245, 193, 102, 0.25), 0 2px 8px rgba(0, 0, 0, 0.96)"
                        : undefined,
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
