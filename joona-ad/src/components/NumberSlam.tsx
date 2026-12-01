import {KineticText} from "./KineticText";
import {theme} from "../theme";

export const NumberSlam = ({value, caption, punch = false}: {
  value: string; caption?: string; punch?: boolean;
}) => (
  <div>
    <KineticText text={value} variant={punch ? "travel" : "scale"} split="line"
      style={{fontSize: punch ? 330 : 200, color: punch ? theme.ink : theme.accent, letterSpacing: "-0.035em"}} />
    {caption ? <KineticText text={caption} variant="fade" style={{
      fontFamily: theme.sans, fontSize: 43, marginTop: 26, letterSpacing: "-0.025em",
    }} /> : null}
  </div>
);
