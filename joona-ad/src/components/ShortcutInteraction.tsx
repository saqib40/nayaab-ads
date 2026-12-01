import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {interaction, motion, toFrames} from "../timeline";
import {theme} from "../theme";
import {KeyCombo} from "./Keycap";
import {ListeningPill} from "./ListeningPill";

export const ShortcutInteraction = ({doneAt}: {doneAt: number}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const phase = time / doneAt;
  const morph = interpolate(phase, interaction.keyMorph, [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: theme.ease,
  });
  const expand = interpolate(phase, interaction.fieldExpand, [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: theme.ease,
  });
  const typed = Math.floor(interpolate(time, [doneAt, doneAt + interaction.doneTyping], [0, 5], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  }));
  const done = time >= doneAt;
  return (
    <div style={{position: "relative", height: 480}}>
      <div style={{fontFamily: theme.display, fontSize: 104, marginBottom: 42}}>
        {done ? "Done." : <>Hold. <span style={{color: theme.accent}}>Speak.</span></>}
      </div>
      <div style={{
        width: 300 + expand * 720, height: 110 + expand * 75, margin: "0 auto",
        borderRadius: 24 + morph * 6, border: `1px solid ${theme.line}`,
        boxShadow: theme.shadow, background: theme.surface, position: "relative",
      }}>
        <div style={{
          position: "absolute", inset: 0, display: "flex", justifyContent: "center",
          alignItems: "center", opacity: 1 - morph,
          transform: `scale(${1 - morph * 0.35})`,
        }}><KeyCombo /></div>
        <div style={{
          position: "absolute", top: 24, left: 36, opacity: expand,
          fontFamily: theme.sans, color: theme.muted, fontSize: 18,
        }}>Any text field <span style={{marginLeft: 22}}>Windows / macOS</span></div>
        <div style={{
          position: "absolute", left: 36, top: 75, opacity: expand, fontSize: 45,
          fontFamily: theme.sans, color: theme.ink,
        }}>
          {"Done.".slice(0, typed)}
          <span style={{
            display: "inline-block", width: 3, height: 43, marginLeft: 4, verticalAlign: "middle",
            background: theme.accent,
            opacity: Math.floor(frame / toFrames(motion.cursorBlink, fps)) % 2 ? 0 : 1,
          }} />
        </div>
        <div style={{
          position: "absolute", left: "50%", top: 20 + expand * 195,
          transform: `translateX(-50%) scale(${0.82 + morph * 0.18})`, opacity: morph,
        }}><ListeningPill status={done ? "Inserted" : "Listening"} /></div>
      </div>
      <div style={{
        marginTop: 125, fontSize: 18, fontFamily: theme.sans, color: theme.accent,
      }}>ILLUSTRATIVE INTERACTION / Joona UI capture needed</div>
      <div style={{marginTop: 10, fontSize: 16, fontFamily: theme.sans, color: theme.muted}}>
        Voice audio placeholder / no live transcription
      </div>
    </div>
  );
};
