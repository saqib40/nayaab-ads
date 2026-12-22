import React from "react";
import { AbsoluteFill } from "remotion";

export const MonsterIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2.5C7.8 2.5 4.8 5.6 4.8 9.9c0 2.5.9 4.2 2.1 5.3.4.4.6.9.6 1.5V19c0 .8.7 1.5 1.5 1.5h6c.8 0 1.5-.7 1.5-1.5v-2.3c0-.6.2-1.1.6-1.5 1.2-1.1 2.1-2.8 2.1-5.3 0-4.3-3-7.4-7.2-7.4Z"
      stroke={color} strokeWidth="2"
    />
    <circle cx="9.2" cy="10.2" r="1.6" fill={color} />
    <circle cx="14.8" cy="10.2" r="1.6" fill={color} />
    <path d="M9.5 15h5" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ClockIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
    <path d="M12 7v5l3.5 2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CrosshairIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="7.5" stroke={color} strokeWidth="2" />
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="12" r="1.8" fill={color} />
  </svg>
);

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.45 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 48%, rgba(0,0,0,${strength}) 100%)`,
      pointerEvents: "none",
    }}
  />
);
