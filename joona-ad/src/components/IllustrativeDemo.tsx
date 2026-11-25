import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {interaction, motion, toFrames} from "../timeline";
import {theme} from "../theme";
import {ListeningPill} from "./ListeningPill";

export const IllustrativeDemo = ({
  rewrite, duration, availableVoice, offset,
}: {rewrite: boolean; duration: number; availableVoice: boolean; offset: number}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const phase = frame / toFrames(duration, fps);
  const progress = (range: number[]) => interpolate(phase, range, [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: theme.ease,
  });
  const typed = progress(rewrite ? interaction.rewrite : interaction.dictation);
  const selection = progress(interaction.selection);
  const replacing = rewrite && phase >= interaction.rewrite[0];
  const output = rewrite ? "Could you please send me the report?" : "Kal ki meeting ka time badal do.";
  const value = rewrite && !replacing ? "Send me the report." : output.slice(0, Math.floor(output.length * typed));
  const app = rewrite ? "Draft message" : phase < interaction.appChanges[0]
    ? "Notes" : phase < interaction.appChanges[1] ? "Email" : "Document";
  return (
    <div style={{padding: "22px 40px", fontFamily: theme.sans, position: "relative", height: "100%"}}>
      <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 17}}>
        <span style={{color: theme.ink}}>{app} <span style={{color: theme.muted}}>/ generic text field</span></span>
        <span style={{color: theme.accent}}>ILLUSTRATIVE UI / real Joona capture needed</span>
      </div>
      <div style={{
        marginTop: 22, height: 145, border: `1px solid ${theme.line}`, borderRadius: 16,
        padding: "26px 28px", background: "#FCFBFF", position: "relative",
      }}>
        {rewrite && phase >= interaction.selection[1] && !replacing ? <div style={{
          position: "absolute", right: 22, top: 12, fontSize: 16, color: theme.accent,
        }}>Say: &quot;Make this more polite.&quot;</div> : null}
        <div style={{fontSize: 33, color: theme.ink, marginTop: 24}}>
          <span style={{
            background: rewrite && !replacing
              ? `linear-gradient(to right, #DAD0F5 ${selection * 100}%, transparent ${selection * 100}%)`
              : undefined,
          }}>{value}</span>
          <span style={{
            display: "inline-block", width: 2, height: 34, marginLeft: 3, verticalAlign: "middle",
            background: theme.accent,
            opacity: Math.floor(frame / toFrames(motion.cursorBlink, fps)) % 2 ? 0 : 1,
          }} />
        </div>
      </div>
      <div style={{display: "flex", justifyContent: "center", marginTop: 20}}>
        <ListeningPill available={!rewrite && availableVoice} offset={offset}
          status={typed >= 1 ? "Inserted" : rewrite && phase < interaction.selection[1] ? "Select text" : "Listening"} />
      </div>
      <div style={{textAlign: "center", fontSize: 15, marginTop: 12, color: theme.muted}}>
        {availableVoice && !rewrite
          ? "Illustrative text timing / align to the supplied recording before release"
          : "VOICE AUDIO PLACEHOLDER / animation is not a recorded transcription"}
      </div>
    </div>
  );
};
