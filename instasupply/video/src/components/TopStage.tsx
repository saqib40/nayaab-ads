import {interpolate, useCurrentFrame} from "remotion";
import {DURATION_IN_FRAMES} from "../timeline";
import {theme} from "../theme";
import {MaskReveal, TapeStrip} from "./Starburst";

/**
 * v4 Clean Top Stage:
 * - Zero redundant secondary sub-bars ("just in case", "2× payroll cost", etc. that echoed captions/B-roll)
 * - Soft subtle text shadows (never muddy blobs, never clipped by overflow: hidden)
 * - Pure confident anchors: 3 WAYS -> 3 EXTRA BUY -> 2 SUPPLIERS -> 1 SUPPLY RUN
 */
export const TopStage = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, DURATION_IN_FRAMES], [0, 1], {extrapolateRight: "clamp"});

  const isHook = frame < 149;
  const isNum3 = frame >= 149 && frame < 296;
  const isNum2 = frame >= 382 && frame < 525;
  const isNum1 = frame >= 619 && frame < 710;

  return (
    <>
      {/* Razor-thin retention progress bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 5,
          backgroundColor: "rgba(255,255,255,0.16)",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            backgroundColor: frame >= 793 ? theme.greenBright : theme.white,
          }}
        />
      </div>

      {isHook ? <HookPoster frame={frame} /> : null}
      {isNum3 ? <PointHeader key="p3" num="3" title="EXTRA BUY" startFrame={149} /> : null}
      {isNum2 ? <PointHeader key="p2" num="2" title="SUPPLIERS" startFrame={382} /> : null}
      {isNum1 ? <PointHeader key="p1" num="1" title="SUPPLY RUN" startFrame={619} /> : null}
    </>
  );
};

const HookPoster = ({frame}: {frame: number}) => (
  <div
    style={{
      position: "absolute",
      top: 72,
      left: 36,
      right: 36,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 16,
      pointerEvents: "none",
    }}
  >
    <MaskReveal duration={13}>
      <div style={{display: "inline-flex", alignItems: "baseline", gap: 18}}>
        <span
          style={{
            fontFamily: theme.serifItalic,
            fontVariantNumeric: "lining-nums tabular-nums",
            fontSize: 188,
            lineHeight: 0.86,
            color: theme.white,
            textShadow: "0 4px 14px rgba(0,0,0,0.28)",
          }}
        >
          3
        </span>
        <span
          style={{
            fontFamily: theme.display,
            fontWeight: 900,
            fontSize: 148,
            lineHeight: 0.88,
            letterSpacing: "-0.015em",
            color: theme.white,
            textShadow: "0 4px 14px rgba(0,0,0,0.28)",
          }}
        >
          WAYS
        </span>
      </div>
    </MaskReveal>

    {frame >= 99 ? (
      <MaskReveal delay={99} duration={10}>
        <TapeStrip bg={theme.black} color={theme.white} size={30} font="mono">
          #1 TODAY?
        </TapeStrip>
      </MaskReveal>
    ) : null}
  </div>
);

const PointHeader = ({
  num,
  title,
  startFrame,
}: {
  num: string;
  title: string;
  startFrame: number;
}) => (
  <div style={{position: "absolute", top: 96, left: 48, right: 48, pointerEvents: "none"}}>
    <div style={{display: "flex", alignItems: "center", gap: 28}}>
      <MaskReveal delay={startFrame} duration={13}>
        <span
          style={{
            fontFamily: theme.serifItalic,
            fontVariantNumeric: "lining-nums tabular-nums",
            fontSize: 236,
            lineHeight: 0.86,
            color: theme.white,
            textShadow: "0 4px 14px rgba(0,0,0,0.26)",
            display: "block",
            paddingRight: 8,
          }}
        >
          {num}
        </span>
      </MaskReveal>

      <MaskReveal delay={startFrame + 3} duration={12}>
        <span
          style={{
            fontFamily: theme.display,
            fontWeight: 900,
            fontSize: 112,
            lineHeight: 0.9,
            letterSpacing: "-0.015em",
            color: theme.white,
            textShadow: "0 4px 14px rgba(0,0,0,0.26)",
            display: "block",
          }}
        >
          {title}
        </span>
      </MaskReveal>
    </div>
  </div>
);
