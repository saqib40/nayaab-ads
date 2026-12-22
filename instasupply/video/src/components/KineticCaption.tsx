import {interpolate, useCurrentFrame} from "remotion";
import {captions} from "../timeline";
import {safe, theme} from "../theme";

/**
 * Clean masked italic subtitles matching v3 unified typography (Barlow Condensed + DM Serif Display + Inter Tight).
 */
export const KineticCaption = () => {
  const frame = useCurrentFrame();

  const active = captions.find((c) => frame >= c.from && frame < c.to);
  if (!active) return null;

  const localFrame = frame - active.from;
  const p = interpolate(localFrame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: theme.easeOut,
  });

  const isHardSlam = active.words.some((w) => w.text === "HARD.");

  if (isHardSlam) {
    return (
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: safe.bottom - 10,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <div style={{overflow: p >= 0.99 ? "visible" : "hidden"}}>
          <span
            style={{
              display: "block",
              fontFamily: theme.captionItalic,
              fontSize: 38,
              color: theme.white,
              lineHeight: 1.0,
              textShadow: "0 3px 16px rgba(0,0,0,0.85)",
              transform: `translateY(${(1 - p) * 105}%)`,
            }}
          >
            it&apos;s
          </span>
        </div>
        <div style={{overflow: p >= 0.99 ? "visible" : "hidden"}}>
          <span
            style={{
              display: "block",
              fontFamily: theme.display,
              fontWeight: 900,
              fontSize: 226,
              lineHeight: 0.86,
              letterSpacing: "-0.02em",
              color: theme.loss,
              textShadow: "0 14px 40px rgba(0,0,0,0.7)",
              transform: `translateY(${(1 - p) * 105}%)`,
            }}
          >
            HARD.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: safe.side,
        right: safe.side,
        bottom: safe.bottom,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div style={{overflow: p >= 0.99 ? "visible" : "hidden"}}>
        <div
          style={{
            display: "inline-flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            gap: "6px 12px",
            maxWidth: 880,
            transform: `translateY(${(1 - p) * 90}%)`,
            opacity: Math.min(1, p * 1.6),
          }}
        >
          {active.words.map((w, i) => {
            const isAccent = w.accent === "invert";
            const isLoss = w.accent === "loss";
            return (
              <span
                key={i}
                style={{
                  fontFamily: isAccent || isLoss ? theme.serifItalic : theme.captionItalic,
                  fontVariantNumeric: "lining-nums tabular-nums",
                  fontWeight: isAccent || isLoss ? 400 : 600,
                  fontSize: isAccent || isLoss ? 54 : 42,
                  lineHeight: 1.08,
                  letterSpacing: "-0.01em",
                  color: isLoss ? theme.loss : theme.white,
                  textShadow: "0 3px 16px rgba(0,0,0,0.9), 0 1px 4px rgba(0,0,0,0.95)",
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
