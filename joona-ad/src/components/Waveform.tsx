import {useAudioData, visualizeAudio} from "@remotion/media-utils";
import {staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {media} from "../assets";
import {theme} from "../theme";

const Bars = ({values, compact = false}: {values: number[]; compact?: boolean}) => (
  <div style={{display: "flex", height: compact ? 40 : 120, gap: compact ? 3 : 7, alignItems: "center", justifyContent: "center"}}>
    {values.map((value, i) => <div key={i} style={{
      width: compact ? 3 : 6, height: Math.max(3, Math.min(compact ? 34 : 100, value * (compact ? 100 : 330))),
      borderRadius: 5, background: `linear-gradient(${theme.accent}, #C5B4E8)`,
    }} />)}
  </div>
);

const ReactiveWaveform = ({offset, compact}: {offset: number; compact: boolean}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audioData = useAudioData(staticFile(media.demo1Voice));
  if (!audioData) return null;
  return <Bars compact={compact} values={visualizeAudio({
    fps, frame: frame + Math.round(offset * fps), audioData,
    numberOfSamples: compact ? 32 : 64, smoothing: true,
  })} />;
};

export const Waveform = ({available, offset = 0, compact = false}: {
  available: boolean; offset?: number; compact?: boolean;
}) =>
  available ? <ReactiveWaveform offset={offset} compact={compact} /> : compact
    ? <Bars compact values={Array.from({length: 32}, () => 0)} />
    : (
    <div>
      <Bars values={Array.from({length: 64}, () => 0)} />
      <div style={{textAlign: "center", fontSize: 17, color: theme.muted, letterSpacing: "0.06em"}}>
        AUDIO PLACEHOLDER / NO SYNTHETIC VOICE
      </div>
    </div>
  );
