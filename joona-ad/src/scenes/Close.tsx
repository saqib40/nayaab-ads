import {Img, Sequence, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {media} from "../assets";
import {activeCue, release, toFrames} from "../timeline";
import {theme} from "../theme";
import {KineticText} from "../components/KineticText";
import {SceneLayout} from "../components/SceneLayout";
import type {SceneProps} from "./types";
import {WordRail} from "../components/WordRail";

const lines = ["Your voice.", "Any text field.", "Free. No word limits."];

export const Close = ({scene, assets}: SceneProps) => {
  const {fps} = useVideoConfig();
  const index = activeCue(useCurrentFrame(), scene, fps);
  return (
    <SceneLayout scene={scene} label="08 / Find your voice" hero={index === 3} motif={false} continuous>
      {index < lines.length ? <WordRail lines={lines} cues={scene.cues} />
        : <Sequence from={toFrames(scene.cues[3], fps)} layout="none"><div>
          {assets.logo ? <Img src={staticFile(media.logo)} style={{maxWidth: 650, maxHeight: 220}} />
            : <KineticText text="Joona" split="line" variant="travel"
              style={{fontSize: 300, color: theme.paper}} />}
          <div style={{fontSize: 32, fontWeight: 400, marginTop: 30}}>Download for Windows &amp; macOS</div>
          <div style={{
            marginTop: 28, display: "inline-block", padding: "18px 38px",
            background: theme.paper, color: theme.violet, borderRadius: 40, fontSize: 25,
          }}>{release.downloadUrl}</div>
          <div style={{fontSize: 20, marginTop: 30, color: theme.paper}}>
            Free / Open source / MIT
          </div>
        </div></Sequence>}
    </SceneLayout>
  );
};
