import {Audio, OffthreadVideo, Sequence, staticFile, useVideoConfig} from "remotion";
import {demo, demoWindow, toFrames} from "../timeline";
import {media} from "../assets";
import {theme} from "../theme";
import {Waveform} from "./Waveform";
import type {SceneProps} from "../scenes/types";
import {IllustrativeDemo} from "./IllustrativeDemo";

export const DemoFootage = ({scene, assets}: SceneProps) => {
  const {fps} = useVideoConfig();
  if (scene.id !== "demo1" && scene.id !== "demo2") {
    throw new Error("DemoFootage requires a demo scene.");
  }
  const window = demoWindow(scene);
  if (!window || window.duration <= 0) return null;
  const first = scene.id === "demo1";
  const config = demo[scene.id];
  const available = first ? assets.demo1Screen : assets.demo2Screen;
  const source = first ? media.demo1Screen : media.demo2Screen;
  return (
    <Sequence from={toFrames(window.start, fps)} durationInFrames={toFrames(window.duration, fps)} layout="none">
      <div style={{
        width: 1210, margin: "0 auto", border: `1px solid ${theme.line}`, borderRadius: 28,
        overflow: "hidden", background: theme.surface, boxShadow: theme.shadow, textAlign: "left",
      }}>
        <div style={{
          padding: "17px 26px", borderBottom: `1px solid ${theme.line}`, color: theme.muted,
          background: "#F7F5FC",
          fontSize: 19, display: "flex", justifyContent: "space-between",
        }}>
          <span>{first ? "Any Indian language / voice dictation" : "Select / speak / rewrite"}</span>
          <span>{available ? "SUPPLIED SCREEN CAPTURE" : "SCREEN CAPTURE PLACEHOLDER"}</span>
        </div>
        <div style={{height: available ? 330 : 390, position: "relative"}}>
          {available ? <OffthreadVideo src={staticFile(source)}
            trimBefore={toFrames(config.mediaOffset, fps)}
            muted={first && assets.demo1Voice}
            style={{width: "100%", height: "100%", objectFit: "contain"}} />
            : <IllustrativeDemo rewrite={!first} duration={window.duration}
              availableVoice={assets.demo1Voice} offset={config.mediaOffset} />}
        </div>
        {!available ? <div style={{
          padding: "10px 24px", fontSize: 15, color: theme.accent,
          borderTop: `1px solid ${theme.line}`,
        }}>SCREEN CAPTURE NEEDED: {source}</div> : null}
      </div>
      {first && available ? <Waveform available={assets.demo1Voice} offset={config.mediaOffset} /> : null}
      {first && assets.demo1Voice ? <Audio src={staticFile(media.demo1Voice)}
        trimBefore={toFrames(config.mediaOffset, fps)} /> : null}
    </Sequence>
  );
};
