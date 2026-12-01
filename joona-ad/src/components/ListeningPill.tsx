import {theme} from "../theme";
import {Waveform} from "./Waveform";

export const ListeningPill = ({
  status = "Listening", available = false, offset = 0,
}: {status?: string; available?: boolean; offset?: number}) => (
  <div style={{
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 18,
    minWidth: 250, height: 66, padding: "0 25px", borderRadius: 40,
    background: theme.ink, color: theme.paper, boxShadow: "0 8px 28px rgba(85,67,174,0.2)",
    fontFamily: theme.sans, fontSize: 18,
  }}>
    <Waveform compact available={available} offset={offset} />
    <span>{status}</span>
  </div>
);
