import {AbsoluteFill} from "remotion";

export const GrainOverlay = ({
  opacity = 0.045,
  vignette = 0.55,
}: {
  opacity?: number;
  vignette?: number;
}) => (
  <>
    {/* Subtle edge vignette to separate subject from flat beige wall */}
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background: `radial-gradient(ellipse 72% 62% at 50% 46%, rgba(10,10,10,0) 42%, rgba(10,10,10,${vignette}) 100%)`,
      }}
    />
    {/* Fine bottom gradient for guaranteed caption legibility */}
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background:
          "linear-gradient(to bottom, rgba(10,10,10,0.42) 0%, rgba(10,10,10,0) 24%, rgba(10,10,10,0) 64%, rgba(10,10,10,0.72) 100%)",
      }}
    />
    {/* Subtle procedural film grain */}
    <AbsoluteFill style={{pointerEvents: "none", opacity, mixBlendMode: "overlay"}}>
      <svg width="100%" height="100%">
        <filter id="instasupply-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#instasupply-grain)" />
      </svg>
    </AbsoluteFill>
  </>
);
