import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {motion, toFrames} from "../timeline";
import {theme} from "../theme";

export const ScriptMorph = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = interpolate(frame, [
    toFrames(motion.morphHold, fps), toFrames(motion.morphHold + motion.emphasisEntrance, fps),
  ], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: theme.ease,
  });
  return (
    <div style={{height: 120, position: "relative", marginTop: 48, fontSize: 46}}>
      <div style={{
        position: "absolute", width: "100%", fontFamily: theme.indic,
        opacity: 1 - progress, transform: `translateY(${-progress * 14}px)`,
      }}>कल की मीटिंग का समय बदल दो।</div>
      <div style={{
        position: "absolute", width: "100%", opacity: progress,
        transform: `translateY(${(1 - progress) * 14}px)`,
      }}>Change tomorrow&apos;s meeting time.</div>
    </div>
  );
};
