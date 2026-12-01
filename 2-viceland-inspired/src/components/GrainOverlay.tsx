import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * 24fps documentary film grain overlay using inline SVG turbulence
 * shifted by deterministic frame offsets.
 */
export const GrainOverlay: React.FC<{ opacity?: number }> = ({
  opacity = 0.055,
}) => {
  const frame = useCurrentFrame();
  const ox = ((frame * 37) % 120) - 60;
  const oy = ((frame * 71) % 120) - 60;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <svg
        width="120%"
        height="120%"
        style={{
          position: "absolute",
          left: -80,
          top: -80,
          opacity,
          transform: `translate(${ox}px, ${oy}px)`,
          mixBlendMode: "overlay",
        }}
      >
        <filter id="viceland-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves={3}
            seed={(frame % 12) + 1}
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#viceland-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
