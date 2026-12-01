import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {motion, toFrames} from "../timeline";
import {theme} from "../theme";

export const Keycap = ({label, pressedFrame = 0}: {label: string; pressedFrame?: number}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duration = toFrames(motion.keyPress, fps);
  const pressure = interpolate(frame - pressedFrame, [0, duration / 2, duration], [0, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: theme.ease,
  });
  const settle = interpolate(frame - pressedFrame, [0, toFrames(motion.emphasisEntrance, fps)], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: theme.ease,
  });
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      minWidth: 114, height: 92, padding: "0 28px", borderRadius: 22,
      border: `1px solid ${theme.line}`, background: theme.surface, color: theme.ink,
      fontFamily: theme.sans, fontSize: 29, fontWeight: 500,
      transform: `translateY(${pressure * 5 - settle * 16}px) rotate(${settle * (label === "Ctrl" ? -5 : 5)}deg) scale(${1 - pressure * 0.02})`,
      boxShadow: `0 ${7 - pressure * 5}px 0 #DFD8ED, 0 16px 36px rgba(88, 65, 135, 0.08)`,
    }}>{label}</span>
  );
};

export const KeyCombo = ({rewrite = false, mac = false}: {rewrite?: boolean; mac?: boolean}) => {
  const {fps} = useVideoConfig();
  const keys = ["Ctrl", mac ? "Cmd" : "Win", ...(rewrite ? [mac ? "Option" : "Alt"] : [])];
  return (
    <div style={{display: "flex", gap: 18, alignItems: "center", justifyContent: "center"}}>
      {keys.map((key, index) => <Keycap key={key} label={key}
        pressedFrame={toFrames(index * motion.keyStagger, fps)} />)}
    </div>
  );
};
