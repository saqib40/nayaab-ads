import {useId} from "react";
import {AbsoluteFill, interpolateColors, useCurrentFrame, useVideoConfig} from "remotion";
import {motion} from "../timeline";
import {theme} from "../theme";

export const ColorField = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const id = useId().replace(/:/g, "");
  const time = frame / fps;
  const cycle = motion.colorHold + motion.colorBlend;
  const stops = theme.punch.flatMap((_, index) => [index * cycle, index * cycle + motion.colorHold]);
  const bases = theme.punch.flatMap((color) => [color, color]);
  const glows = theme.punchGlow.flatMap((color) => [color, color]);
  const colorTime = time % (cycle * theme.punch.length);
  const base = interpolateColors(colorTime, [...stops, cycle * theme.punch.length], [...bases, bases[0]]);
  const glow = interpolateColors(colorTime, [...stops, cycle * theme.punch.length], [...glows, glows[0]]);
  const drift = time / motion.fieldDrift * Math.PI * 2;
  return (
    <AbsoluteFill aria-hidden style={{background: base, overflow: "hidden"}}>
      <AbsoluteFill style={{
        background: `radial-gradient(ellipse at ${28 + Math.sin(drift) * 20}% ${35 + Math.cos(drift) * 18}%, ${glow} 0%, transparent 60%)`,
        opacity: 0.52,
      }} />
      <div style={{
        position: "absolute", width: 1300, height: 1300, borderRadius: "50%",
        left: "48%", top: "15%", border: "110px solid rgba(255,255,255,0.07)",
        transform: `translate(-50%, -50%) rotate(-25deg) scaleX(${1.1 + Math.sin(drift) * 0.15})`,
      }} />
      <svg width="100%" height="100%" style={{position: "absolute", opacity: 0.055}}>
        <defs>
          <filter id={`${id}-grain`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" seed="8" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter={`url(#${id}-grain)`} />
      </svg>
      <AbsoluteFill style={{background: "rgba(0, 0, 0, 0.3)"}} />
    </AbsoluteFill>
  );
};
