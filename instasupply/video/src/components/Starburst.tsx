import type {CSSProperties, ReactNode} from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {theme} from "../theme";

/**
 * Masked baseline reveal — clips ONLY during the active slide animation,
 * switching cleanly to overflow: "visible" when settled so shadows NEVER get sliced into a box!
 */
export const MaskReveal = ({
  children,
  delay = 0,
  duration = 12,
  style,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  style?: CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: theme.easeOut,
  });
  const y = (1 - progress) * 108;

  return (
    <div style={{overflow: progress >= 0.99 ? "visible" : "hidden", ...style}}>
      <div
        style={{
          transform: `translateY(${y}%)`,
          opacity: Math.min(1, progress * 1.6),
        }}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Clean 0° architectural rectangular label bar.
 */
export const TapeStrip = ({
  children,
  bg = theme.white,
  color = theme.black,
  size = 36,
  font = "display",
  style,
}: {
  children: ReactNode;
  bg?: string;
  color?: string;
  rotate?: number;
  size?: number;
  font?: "sans" | "display" | "condensed" | "serifItalic" | "mono";
  style?: CSSProperties;
}) => {
  const fontFamily =
    font === "display" || font === "condensed"
      ? theme.display
      : font === "serifItalic"
      ? theme.serifItalic
      : font === "mono"
      ? theme.mono
      : theme.sans;

  return (
    <div
      style={{
        display: "inline-block",
        backgroundColor: bg,
        color,
        fontFamily,
        fontSize: size,
        fontWeight: font === "serifItalic" ? 400 : font === "mono" ? 700 : 800,
        letterSpacing: font === "mono" ? "0.08em" : font === "display" || font === "condensed" ? "0.02em" : "-0.015em",
        lineHeight: 1.0,
        padding: "10px 22px 11px",
        borderRadius: 4,
        boxShadow: "0 6px 18px rgba(0,0,0,0.22)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
