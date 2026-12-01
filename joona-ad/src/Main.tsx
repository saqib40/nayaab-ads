import type {ComponentType} from "react";
import {AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig} from "remotion";
import type {Assets} from "./assets";
import {media} from "./assets";
import {type CutId, demoWindow, getTimeline, musicVolume, release, toFrames} from "./timeline";
import {theme} from "./theme";
import {Hook} from "./scenes/Hook";
import {Reveal} from "./scenes/Reveal";
import {Negatives} from "./scenes/Negatives";
import {Demo1} from "./scenes/Demo1";
import {Trust} from "./scenes/Trust";
import {Demo2} from "./scenes/Demo2";
import {Montage} from "./scenes/Montage";
import {Close} from "./scenes/Close";
import type {SceneProps} from "./scenes/types";

export type MainProps = {cut: CutId; assets: Assets};

const components = {
  hook: Hook, reveal: Reveal, negatives: Negatives, demo1: Demo1,
  trust: Trust, demo2: Demo2, montage: Montage, close: Close,
} satisfies Record<string, ComponentType<SceneProps>>;

export const Main = ({cut, assets}: MainProps) => {
  const {fps, durationInFrames} = useVideoConfig();
  const timeline = getTimeline(cut);
  const windows = timeline.flatMap((scene) => {
    const window = demoWindow(scene);
    const audible = scene.id === "demo1"
      ? assets.demo1Voice || assets.demo1Screen : assets.demo2Screen;
    return window && audible ? [{start: scene.start + window.start, duration: window.duration}] : [];
  });
  const missing = [
    !assets.music && "MUSIC",
    !assets.demo1Screen && "DEMO 1",
    !assets.demo2Screen && "DEMO 2",
    !assets.logo && "LOGO",
  ].filter(Boolean);
  return (
    <AbsoluteFill
      style={{
        background: theme.ink,
        scale: 1.009
      }}
    >
      {timeline.map((scene) => {
        const Scene = components[scene.id];
        return <Sequence key={scene.id} from={toFrames(scene.start, fps)}
          durationInFrames={toFrames(scene.duration, fps)} name={scene.id}>
          <Scene scene={scene} assets={assets} />
        </Sequence>;
      })}
      {assets.music ? <Audio src={staticFile(media.music)}
        volume={(frame) => musicVolume(frame, windows, fps, durationInFrames)} /> : null}
      {!release.approved || missing.length ? <div style={{
        position: "absolute", top: 38, left: 90, right: 90,
        display: "flex", justifyContent: "space-between", fontFamily: theme.sans,
        color: theme.muted, fontSize: 15, letterSpacing: "0.03em",
        background: "rgba(255, 255, 255, 0.82)", border: `1px solid ${theme.line}`,
        borderRadius: 30, padding: "10px 20px",
      }}>
        <span>WORK IN PROGRESS / {cut}</span>
        <span>{missing.length ? `${missing.join(" / ")} PLACEHOLDERS` : "BRAND / COPY / BEAT SYNC UNAPPROVED"}</span>
      </div> : null}
    </AbsoluteFill>
  );
};
