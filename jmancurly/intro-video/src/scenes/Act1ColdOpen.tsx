import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { f } from "../timeline";
import { theme } from "../theme";
import { MicroFlash, SoftVignette, SplitScreenVR } from "../components/Overlays";

export const Act1ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const grabScale = interpolate(frame, [0, f(1.55)], [1.03, 1.1], { extrapolateRight: "clamp" });
  const loomScale = interpolate(frame, [f(1.55), f(3.5)], [1.0, 1.07], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      {/* 0.0 -> 1.55s: Frame-0 scroll-stopper — monster hands grabbing screaming player */}
      <Sequence from={0} durationInFrames={f(1.55)}>
        <OffthreadVideo
          src={staticFile("clips/hook_clark_grab.mp4")}
          startFrom={f(1.3)}
          volume={0.72}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${grabScale})`,
            transformOrigin: "center 40%",
          }}
        />
        <SoftVignette strength={0.44} />
      </Sequence>

      {/* 1.55 -> 3.50s: Towering Clark reveal + VR living-room split-screen (no generic "coming up:" label!) */}
      <Sequence from={f(1.55)} durationInFrames={f(1.95)}>
        <SplitScreenVR
          vrClip="hook_clark_loom.mp4"
          irlClip="irl_hook_loom.mp4"
          vrStartFrom={f(1.8)}
          irlStartFrom={f(1.8)}
          vrVolume={0}
          vrScale={loomScale}
        />
        <SoftVignette strength={0.38} />
        <MicroFlash />
      </Sequence>

      {/* 3.50 -> 4.70s: Red muscle car inside Backrooms lobby */}
      <Sequence from={f(3.5)} durationInFrames={f(1.2)}>
        <OffthreadVideo
          src={staticFile("clips/tease_red_car.mp4")}
          startFrom={f(1.2)}
          volume={0.85}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <SoftVignette strength={0.32} />
      </Sequence>

      {/* 4.70 -> 5.90s: Dark shootout muzzle flash */}
      <Sequence from={f(4.7)} durationInFrames={f(1.2)}>
        <OffthreadVideo
          src={staticFile("clips/tease_dark_shootout.mp4")}
          startFrom={f(2.05)}
          volume={0.85}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(1.28) contrast(1.1)" }}
        />
        <SoftVignette strength={0.36} />
      </Sequence>

      {/* 5.90 -> 7.10s: Pirate Clark flashlight corridor chase (appears ONLY here — zero duplicate!) */}
      <Sequence from={f(5.9)} durationInFrames={f(1.2)}>
        <OffthreadVideo
          src={staticFile("clips/tease_flashlight_chase.mp4")}
          startFrom={f(1.2)}
          volume={0.85}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <SoftVignette strength={0.34} />
      </Sequence>
    </AbsoluteFill>
  );
};
