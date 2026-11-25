import {useId} from "react";
import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {motion, toFrames} from "../timeline";
import {theme} from "../theme";

export const VoiceHalo = ({size = 160, hero = false}: {size?: number; hero?: boolean}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const id = useId().replace(/:/g, "");
  const seconds = frame / fps;
  const phase = seconds / motion.haloCycle * Math.PI * 2;
  const entrance = interpolate(frame, [0, toFrames(motion.entrance, fps)], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: theme.ease,
  });
  return (
    <div aria-hidden style={{
      width: size, height: size, opacity: entrance,
      transform: `translateY(${Math.sin(phase) * 7}px) scale(${0.94 + entrance * 0.06 + Math.sin(phase) * 0.025})`,
    }}>
      <svg width={size} height={size} viewBox="0 0 256 256" style={{
        overflow: "visible", transform: `rotate(${seconds / motion.haloTurn * 360}deg)`,
        filter: hero ? undefined : "drop-shadow(0 12px 18px rgba(101, 78, 162, 0.13))",
      }}>
        <defs>
          <linearGradient id={`${id}-rim`} x1="0.2" y1="0" x2="0.8" y2="1" gradientUnits="objectBoundingBox">
            <stop offset="0" stopColor={hero ? "#AD9AE7" : "#8C7ED4"} />
            <stop offset="0.36" stopColor={theme.violet} />
            <stop offset="0.73" stopColor="#BDA8DF" />
            <stop offset="1" stopColor={theme.peach} />
          </linearGradient>
          <linearGradient id={`${id}-light`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="0.48" stopColor="#CDC5F6" stopOpacity="0.12" />
            <stop offset="1" stopColor={theme.peach} stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <g transform={`translate(128 128) rotate(${Math.sin(phase) * 9}) translate(-128 -128)`}>
          <path fill={`url(#${id}-rim)`} fillRule="evenodd" d="
            M132 24C194 20 224 64 227 125C230 185 200 229 139 232
            C75 236 29 208 25 143C21 80 65 29 132 24Z
            M132 66C91 66 69 99 74 137C79 172 102 190 136 188
            C171 186 185 157 183 126C181 93 168 65 132 66Z
          " />
          <ellipse cx="128" cy="128" rx="101" ry="69"
            transform="rotate(-38 128 128)" fill="none"
            stroke={`url(#${id}-light)`} strokeWidth="14" />
          <path d="M66 76C89 42 151 34 188 70" fill="none"
            stroke="#F7F1FF" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
        </g>
      </svg>
    </div>
  );
};
