import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {lyricCues} from "../lyrics";
import {letterbox, theme} from "../theme";

export const LetterboxOverlay = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timeSec = frame / fps;

  const activeCue = lyricCues.find(
    (cue) => timeSec >= cue.startSec && timeSec <= cue.endSec,
  );

  const captionOpacity = activeCue
    ? interpolate(
        timeSec,
        [
          activeCue.startSec,
          activeCue.startSec + 0.06,
          activeCue.endSec - 0.06,
          activeCue.endSec,
        ],
        [0, 1, 1, 0],
        {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
      )
    : 0;

  const bottomBarTop = letterbox.windowTop + letterbox.windowHeight;
  const bottomBarHeight = letterbox.height - bottomBarTop;

  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      {/* Top letterbox bar */}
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

      {/* Bottom letterbox bar */}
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

      {/* Centered Hinglish lyric subtitle inside bottom of 4:3 window */}
      {activeCue ? (
        <div
          style={{
            position: "absolute",
            left: 36,
            right: 36,
            top: bottomBarTop - letterbox.captionBottomFromWindow - 26,
            textAlign: "center",
            fontFamily: theme.sans,
            fontSize: letterbox.captionFontSize,
            fontWeight: 500,
            color: theme.captionColor,
            opacity: captionOpacity,
            textShadow:
              "0 1px 4px rgba(0, 0, 0, 0.95), 0 0 10px rgba(0, 0, 0, 0.8)",
            letterSpacing: "0.005em",
          }}
        >
          {activeCue.text}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
