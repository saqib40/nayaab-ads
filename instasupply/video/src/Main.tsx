import {Audio} from "@remotion/media";
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from "remotion";
import {
  AROLL_FRAMES,
  END_CARD_FRAMES,
  editorialBreaks,
  getCameraScale,
} from "./timeline";
import {theme} from "./theme";
import {GrainOverlay} from "./components/GrainOverlay";
import {TopStage} from "./components/TopStage";
import {KineticCaption} from "./components/KineticCaption";
import {
  GarageDeadStockCard,
  OneAppResolveCard,
  SupplierMapCard,
  TwoWagesCard,
} from "./components/EditorialCards";
import {EndCard} from "./components/EndCard";
import {BrandMark} from "./components/BrandMark";

export const Main = () => {
  const frame = useCurrentFrame();
  const {scale, shiftY} = getCameraScale(frame);
  const inPocket = frame >= 782 && frame < 793;
  const inBrandTag = frame >= 832 && frame < 871;

  return (
    <AbsoluteFill style={{backgroundColor: theme.black}}>
      {/* Base A-roll layer (trimmed, muted video; ceiling killed via scale >= 1.24 anchored bottom-center) */}
      <Sequence from={0} durationInFrames={AROLL_FRAMES} name="A-Roll (trimmed)">
        <AbsoluteFill style={{overflow: "hidden", backgroundColor: theme.black}}>
          <OffthreadVideo
            src={staticFile("media/aroll_trimmed.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transformOrigin: "50% 100%",
              transform: `scale(${scale}) translateY(${shiftY}px)`,
              filter: "contrast(1.07) saturate(0.95) brightness(0.98)",
            }}
          />
          <GrainOverlay opacity={0.04} vignette={0.56} />
        </AbsoluteFill>
      </Sequence>

      {/* Top editorial stage (minimal numerals & tape labels, zero corner clutter, zero stars) */}
      <TopStage />

      {/* Word-synced understated italic captions */}
      <KineticCaption />

      {/* Minimal monochrome brand badge when smiling on "InstaSupply" (f832-871) */}
      {inBrandTag ? (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              backgroundColor: "rgba(10,10,10,0.88)",
              padding: "14px 28px",
              borderRadius: 999,
            }}
          >
            <BrandMark variant="light" size={44} showWordmark={false} />
            <span
              style={{
                fontFamily: theme.sans,
                fontWeight: 800,
                fontSize: 34,
                color: theme.white,
                letterSpacing: "-0.03em",
              }}
            >
              InstaSupply
            </span>
          </div>
        </div>
      ) : null}

      {/* 4 Full-frame editorial B-roll breaks */}
      {editorialBreaks.map((brk) => (
        <Sequence
          key={brk.id}
          from={brk.from}
          durationInFrames={brk.durationInFrames}
          name={`Break — ${brk.id}`}
        >
          {brk.id === "garage" ? <GarageDeadStockCard /> : null}
          {brk.id === "suppliers" ? <SupplierMapCard /> : null}
          {brk.id === "wages" ? <TwoWagesCard /> : null}
          {brk.id === "oneApp" ? <OneAppResolveCard /> : null}
        </Sequence>
      ))}

      {/* Deliberate silent pure-black breath pocket (11 frames = 0.37s) right before "One app" */}
      {inPocket ? <AbsoluteFill style={{backgroundColor: theme.black}} /> : null}

      {/* Minimal 2.0s monochrome InstaSupply end card */}
      <Sequence from={AROLL_FRAMES} durationInFrames={END_CARD_FRAMES} name="End Card">
        <EndCard />
      </Sequence>

      {/* Single timeline-compiled audio mix built by bayaan@0.5.0 `bayaan audio build` */}
      <Audio src={staticFile("audio/mix.wav")} />
    </AbsoluteFill>
  );
};
