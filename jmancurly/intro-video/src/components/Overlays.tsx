import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";

/** Signature jmancurly 64/36 vertical split-screen: VR POV left + full-body IRL right. */
export const SplitScreenVR: React.FC<{
  vrClip: string;
  irlClip: string;
  vrVolume?: number;
  vrStartFrom?: number;
  irlStartFrom?: number;
  vrScale?: number;
  vrFilter?: string;
}> = ({
  vrClip,
  irlClip,
  vrVolume = 0,
  vrStartFrom = 0,
  irlStartFrom = 0,
  vrScale = 1,
  vrFilter,
}) => (
  <AbsoluteFill style={{ flexDirection: "row", display: "flex", backgroundColor: theme.colors.bg }}>
    <div style={{ width: "64%", height: "100%", overflow: "hidden", position: "relative" }}>
      <OffthreadVideo
        src={staticFile(`clips/${vrClip}`)}
        startFrom={vrStartFrom}
        volume={vrVolume}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${vrScale})`,
          transformOrigin: "center center",
          filter: vrFilter,
        }}
      />
    </div>
    {/* Clean thin seam — matches jmancurly's real split-screens */}
    <div style={{ width: 3, height: "100%", backgroundColor: theme.colors.divider, zIndex: 2 }} />
    <div style={{ flex: 1, height: "100%", overflow: "hidden", position: "relative" }}>
      <OffthreadVideo
        src={staticFile(`clips/${irlClip}`)}
        startFrom={irlStartFrom}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "52% 48%",
          transform: "scale(1.18)",
        }}
      />
    </div>
  </AbsoluteFill>
);

/** Naked lowercase white POV label top-left — ZERO pill, ZERO border, ZERO dot. */
export const PovLabel: React.FC<{ text: string; top?: number; left?: number; size?: number }> = ({
  text,
  top = 34,
  left = 44,
  size = 46,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left,
      fontFamily: theme.fonts.display,
      fontSize: size,
      fontWeight: 700,
      color: theme.colors.white,
      letterSpacing: "-0.02em",
      lineHeight: 1,
      textShadow: theme.shadows.pov,
      WebkitTextStroke: "1.2px rgba(0,0,0,0.45)",
      paintOrder: "stroke fill",
      zIndex: 20,
      pointerEvents: "none",
    }}
  >
    {text}
  </div>
);

/** Naked lowercase white subtitles — ZERO box/bar behind text. */
export const Subtitle: React.FC<{
  text: string;
  bottom?: number;
  widthPct?: number;
  color?: string;
  size?: number;
}> = ({ text, bottom = 54, widthPct = 100, color = theme.colors.white, size = 56 }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 4], [0.96, 1], { extrapolateRight: "clamp" });
  const op = interpolate(frame, [0, 3], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        bottom,
        left: 0,
        width: `${widthPct}%`,
        display: "flex",
        justifyContent: "center",
        padding: "0 56px",
        opacity: op,
        transform: `scale(${scale})`,
        zIndex: 25,
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontFamily: theme.fonts.display,
          fontSize: size,
          fontWeight: 800,
          color,
          letterSpacing: "-0.025em",
          textAlign: "center",
          lineHeight: 1.08,
          textShadow: theme.shadows.text,
          WebkitTextStroke: "2px rgba(0,0,0,0.62)",
          paintOrder: "stroke fill",
        }}
      >
        {text}
      </span>
    </div>
  );
};

/** Ryan Trahan × jmancurly naked floating rule text — NO card box, NO border, NO blur rectangle. */
export const RuleText: React.FC<{
  kicker: string;
  headline: string;
  subline?: string;
  headlineColor?: string;
  align?: "center" | "top";
}> = ({
  kicker,
  headline,
  subline,
  headlineColor = theme.colors.white,
  align = "center",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.snap });
  const y = interpolate(p, [0, 1], [22, 0]);
  const op = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        justifyContent: align === "top" ? "flex-start" : "center",
        alignItems: "center",
        paddingTop: align === "top" ? 96 : 0,
        paddingLeft: 110,
        paddingRight: 110,
        pointerEvents: "none",
        zIndex: 22,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          opacity: op,
          transform: `translateY(${y}px)`,
        }}
      >
        <div
          style={{
            fontFamily: theme.fonts.display,
            fontSize: 44,
            fontWeight: 900,
            color: theme.colors.yellow,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            textShadow: theme.shadows.title,
            WebkitTextStroke: "1.5px rgba(0,0,0,0.5)",
            paintOrder: "stroke fill",
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            fontFamily: theme.fonts.display,
            fontSize: 98,
            fontWeight: 900,
            color: headlineColor,
            letterSpacing: "-0.03em",
            lineHeight: 0.98,
            textAlign: "center",
            textTransform: "uppercase",
            textShadow: theme.shadows.title,
            WebkitTextStroke: "2.5px rgba(0,0,0,0.58)",
            paintOrder: "stroke fill",
          }}
        >
          {headline}
        </div>
        {subline && (
          <div
            style={{
              fontFamily: theme.fonts.display,
              fontSize: 38,
              fontWeight: 700,
              color: theme.colors.white,
              letterSpacing: "-0.015em",
              textAlign: "center",
              marginTop: 8,
              textShadow: theme.shadows.text,
              WebkitTextStroke: "1.2px rgba(0,0,0,0.5)",
              paintOrder: "stroke fill",
            }}
          >
            {subline}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/** Naked crisp white live ticking countdown top-right — ZERO pill, ZERO box, ZERO monospace. */
export const LiveTimerHud: React.FC<{
  elapsedFramesOffset?: number;
  startSeconds?: number;
  label?: string;
  urgent?: boolean;
}> = ({ elapsedFramesOffset = 0, startSeconds = 900, label = "round 1 / 5", urgent = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalElapsedS = Math.floor((frame + elapsedFramesOffset) / fps);
  const remaining = Math.max(0, startSeconds - totalElapsedS);
  const mm = Math.floor(remaining / 60);
  const ss = remaining % 60;
  const text = `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;

  return (
    <div
      style={{
        position: "absolute",
        top: 28,
        right: 44,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        zIndex: 24,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: theme.fonts.display,
          fontSize: 22,
          fontWeight: 800,
          color: theme.colors.yellow,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          textShadow: theme.shadows.pov,
          marginBottom: -2,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: theme.fonts.display,
          fontSize: 56,
          fontWeight: 900,
          color: urgent ? theme.colors.red : theme.colors.white,
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "-0.02em",
          lineHeight: 1,
          textShadow: theme.shadows.title,
          WebkitTextStroke: "2px rgba(0,0,0,0.6)",
          paintOrder: "stroke fill",
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** Restrained 2-frame pure white hard impact cut (NO muddy grey/salmon washes). */
export const MicroFlash: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= 2) return null;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        opacity: frame === 0 ? 0.55 : 0.22,
        zIndex: 40,
        pointerEvents: "none",
      }}
    />
  );
};

export const SoftVignette: React.FC<{ strength?: number }> = ({ strength = 0.36 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 52%, rgba(0,0,0,${strength}) 100%)`,
      pointerEvents: "none",
    }}
  />
);
