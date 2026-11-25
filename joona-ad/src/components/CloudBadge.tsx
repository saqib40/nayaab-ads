import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {motion, toFrames} from "../timeline";
import {theme} from "../theme";

export const CloudBadge = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const span = toFrames(motion.entrance, fps);
  const opacity = interpolate(frame, [0, span / 2, span, span * 1.5], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 15, marginTop: 35,
      padding: "15px 24px", border: `1px solid ${theme.line}`, borderRadius: 50,
      background: "#F1EDFA",
      color: theme.accent, fontSize: 24, opacity,
    }}>
      <svg width="30" height="24" viewBox="0 0 30 24" fill="none">
        <path d="M7 20h16a6 6 0 0 0 0-12 8 8 0 0 0-15-1A6.5 6.5 0 0 0 7 20Z"
          stroke="currentColor" strokeWidth="2" />
      </svg>
      Cloud only when you opt in
    </div>
  );
};
