import type {ReactNode} from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {activeCue, motion, type SceneId, type SceneTiming, toFrames} from "../timeline";
import {theme} from "../theme";
import {VoiceHalo} from "./VoiceHalo";
import {ColorField} from "./ColorField";

const sceneExits = {
  hook: "up",
  reveal: "left",
  negatives: "right",
  demo1: "up",
  trust: "still",
  demo2: "left",
  montage: "left",
  close: "still",
} satisfies Record<SceneId, keyof typeof theme.exits>;

export const SceneLayout = ({
  scene, children, label, hero = false, motif = true, dark = false, continuous = false,
}: {
  scene: SceneTiming; children: ReactNode; label: string; hero?: boolean; motif?: boolean;
  dark?: boolean; continuous?: boolean;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const nextCue = continuous ? scene.duration : scene.id === "demo2" && frame < toFrames(scene.cues[3], fps)
    ? scene.cues[3]
    : scene.cues.find((cue) => cue > frame / fps) ?? scene.duration;
  const previousCue = scene.cues.filter((cue) => cue >= 0 && cue <= frame / fps).at(-1) ?? 0;
  const exit = Math.min(motion.exit, (nextCue - previousCue) * motion.maxExitShare);
  const end = toFrames(nextCue, fps);
  const exitProgress = interpolate(frame, [end - Math.max(1, toFrames(exit, fps)), end], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: theme.exitEase,
  });
  const cue = activeCue(frame, scene, fps);
  const isDemoPlayback = (scene.id === "demo1" && cue === 1)
    || (scene.id === "demo2" && cue < 3);
  const direction = isDemoPlayback ? "still" : scene.id === "montage" && cue % 2 === 1
    ? "right" : sceneExits[scene.id];
  const travel = theme.exits[direction];
  const transform = `translate(${travel.x * exitProgress}px, ${travel.y * exitProgress}px)`;
  const opacity = 1 - exitProgress;
  const wash = interpolate(frame, [0, toFrames(scene.duration, fps)], [0, 1], {
    extrapolateRight: "clamp", easing: theme.ease,
  });
  return (
    <AbsoluteFill aria-label={label} style={{
      background: dark ? theme.black : theme.paper, color: hero || dark ? theme.paper : theme.ink,
      fontFamily: theme.sans, overflow: "hidden",
    }}>
      {hero ? <ColorField /> : !dark ? <AbsoluteFill style={{
        background: "radial-gradient(ellipse at 15% 115%, #DDD8F4 0%, transparent 48%), radial-gradient(ellipse at 90% 120%, #EEE5F0 0%, transparent 40%)",
        opacity: 0.55 + wash * 0.2,
      }} /> : null}
      {!hero && !dark && motif ? <div style={{
        position: "absolute", top: 200, left: "50%", transform: "translateX(-50%)",
        opacity,
      }}><VoiceHalo /></div> : null}
      <AbsoluteFill style={{
        padding: hero || !motif ? "180px 145px 160px" : "340px 145px 140px",
        justifyContent: "center", textAlign: "center", opacity, transform,
      }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
