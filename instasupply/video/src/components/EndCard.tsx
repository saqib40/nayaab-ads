import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {BrandMark} from "./BrandMark";
import {theme} from "../theme";

/**
 * Ultra-minimal monochrome outro: pure #0A0A0A black, centered white InstaSupply logo + wordmark,
 * and quiet instasupply.ca underneath. No FOLLOW ask, no starbursts, no clutter.
 */
export const EndCard = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoPop = spring({frame, fps, config: {damping: 20, stiffness: 240}});
  const urlPop = spring({frame: frame - 8, fps, config: {damping: 22, stiffness: 220}});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.black,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 36}}>
        <div style={{transform: `scale(${0.92 + 0.08 * logoPop})`, opacity: logoPop}}>
          <BrandMark variant="light" size={184} showWordmark />
        </div>
        <span
          style={{
            fontFamily: theme.mono,
            fontSize: 26,
            color: theme.inkMuted,
            letterSpacing: "0.12em",
            opacity: urlPop,
          }}
        >
          instasupply.ca
        </span>
      </div>
    </AbsoluteFill>
  );
};
