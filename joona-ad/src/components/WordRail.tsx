import {interpolate, Sequence, useCurrentFrame, useVideoConfig} from "remotion";
import {motion, toFrames} from "../timeline";
import {theme} from "../theme";
import {KineticText} from "./KineticText";

const RailRow = ({text, index}: {text: string; index: number}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = interpolate(frame, [
    toFrames(motion.railStagger, fps),
    toFrames(motion.railStagger + motion.railEntrance, fps),
  ], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: theme.ease,
  });
  const reverse = index % 2 === 1;
  const color = theme.rail[index % theme.rail.length];
  return (
    <div style={{display: "flex", alignItems: "center", gap: 32, height: 118}}>
      <div style={{
        flex: reverse ? 2 : 0.65, height: 3, background: color,
        transform: `scaleX(${progress})`, transformOrigin: reverse ? "right" : "left",
      }} />
      <KineticText text={text} split="line" pace="quick" variant="slide" style={{
        fontFamily: theme.sans, fontSize: 50, letterSpacing: "-0.045em", whiteSpace: "nowrap",
      }} />
      <div style={{
        flex: reverse ? 0.65 : 2, height: 3, background: theme.rail[(index + 1) % theme.rail.length],
        transform: `scaleX(${progress})`, transformOrigin: reverse ? "left" : "right",
      }} />
    </div>
  );
};

export const WordRail = ({lines, cues}: {lines: string[]; cues: number[]}) => {
  const {fps} = useVideoConfig();
  return (
    <div style={{width: 1280, maxWidth: "100%", margin: "0 auto"}}>
      {lines.map((text, index) => <div key={text} style={{height: 118}}>
        <Sequence from={toFrames(cues[index], fps)} layout="none">
          <RailRow text={text} index={index} />
        </Sequence>
      </div>)}
    </div>
  );
};
