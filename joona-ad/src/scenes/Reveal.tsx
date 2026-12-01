import {AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {media} from "../assets";
import {activeCue, motion, toFrames} from "../timeline";
import {theme} from "../theme";
import {KineticText} from "../components/KineticText";
import {ShortcutInteraction} from "../components/ShortcutInteraction";
import {SceneLayout} from "../components/SceneLayout";
import type {SceneProps} from "./types";

export const Reveal = ({scene, assets}: SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const index = activeCue(frame, scene, fps);
  const panStart = toFrames(scene.cues[0], fps);
  const panEnd = toFrames(
    scene.cues[0] + (scene.cues[1] - scene.cues[0]) * motion.namePanShare, fps,
  );
  const panX = interpolate(frame, [panStart, Math.max(panStart + 1, panEnd - 1)], [160, -890], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  if (index === 0 && frame < panEnd) {
    return (
      <AbsoluteFill aria-label="Introducing Joona" style={{background: "#FFFFFF", overflow: "hidden"}}>
        <svg width="100%" height="100%" viewBox="0 0 1920 1080" role="img" aria-label="Joona">
          <text x={panX} y={820} textLength={2650} lengthAdjust="spacingAndGlyphs"
            style={{fontFamily: theme.display, fontSize: 1050, fontWeight: 400, fill: "#000000"}}>
            Joona
          </text>
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <SceneLayout scene={scene} label="02 / Meet your new voice" hero={index === 0} motif={false} continuous={index >= 1}>
      {index === 0 ? <Sequence from={panEnd} layout="none">
        <div>
          {assets.logo
            ? <Img src={staticFile(media.logo)} style={{maxWidth: 650, maxHeight: 240}} />
            : <KineticText text="Joona" split="line" variant="fade" pace="quick"
              style={{fontSize: 380, color: theme.paper}} />}
          <KineticText text="Free · Open source · MIT" variant="fade" pace="quick" split="line"
            style={{fontFamily: theme.sans, fontSize: 32, letterSpacing: "-0.015em", marginTop: 30}} />
        </div>
      </Sequence> : null}
      {index >= 1 ? <Sequence from={toFrames(scene.cues[1], fps)} layout="none">
        <ShortcutInteraction doneAt={scene.cues[2] - scene.cues[1]} />
      </Sequence> : null}
    </SceneLayout>
  );
};
