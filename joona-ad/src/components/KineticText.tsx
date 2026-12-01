import type {CSSProperties} from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {motion, toFrames} from "../timeline";
import {theme} from "../theme";

type Props = {
  text: string;
  startFrame?: number;
  variant?: "slide" | "scale" | "fade" | "type" | "travel";
  split?: "words" | "letters" | "line";
  pace?: "normal" | "quick";
  style?: CSSProperties;
};

export const KineticText = ({
  text, startFrame = 0, variant = "slide", split = "words", pace = "normal", style,
}: Props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pieces = split === "line" ? [text] : split === "letters" ? Array.from(text) : text.split(" ");
  const stagger = split === "letters" ? motion.letterStagger : motion.wordStagger;
  const entrance = variant === "travel" ? motion.titleTravel : pace === "quick" ? motion.quickEntrance
    : variant === "scale" ? motion.emphasisEntrance : motion.entrance;
  return (
    <div style={{
      fontFamily: theme.display, fontSize: 112, fontWeight: 400,
      lineHeight: 1.08, letterSpacing: "-0.025em",
      ...style,
    }}>
      {pieces.map((piece, index) => {
        const local = frame - startFrame - toFrames(index * stagger, fps);
        const progress = spring({
          frame: local, fps, config: theme.spring,
          durationInFrames: toFrames(entrance, fps),
        });
        const opacity = interpolate(local, [0, toFrames(entrance * 0.7, fps)], [0, 1], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        });
        const transform = variant === "travel"
          ? `translateX(${(1 - progress) * 460}px) scale(${interpolate(progress, [0, 1], [motion.titleOverscale, 1])})`
          : variant === "scale"
          ? `translateY(${(1 - progress) * 12}px) scale(${interpolate(progress, [0, 1], [1.06, 1])})`
          : variant === "slide" ? `translateY(${(1 - progress) * 18}px)` : undefined;
        return (
          <span key={`${index}-${piece}`} style={{
            display: "inline-block", whiteSpace: "pre",
            marginRight: split === "words" && index < pieces.length - 1 ? "0.24em" : 0,
            opacity: variant === "type" ? Number(local >= 0) : opacity,
            transform,
            filter: variant === "type" || variant === "travel"
              ? undefined : `blur(${Math.max(0, 1 - progress) * 3}px)`,
          }}>{piece}</span>
        );
      })}
    </div>
  );
};
