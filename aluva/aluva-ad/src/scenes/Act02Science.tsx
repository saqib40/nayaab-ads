import React from "react";
import {Audio} from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  HighlighterSweep,
  InkStroke,
  PaperBackdrop,
  PaperCutout,
  PaperSlideWipe,
  PresenterCard,
  ResearchPaperCard,
} from "../components/VoxPrimitives";
import {fonts, onTwos, theme} from "../theme";
import type {SceneProps} from "./types";

const HISTOGRAM_BINS = [
  {ms: 100, val: 0.08, type: "false" as const},
  {ms: 150, val: 0.05, type: "normal" as const},
  {ms: 210, val: 0.34, type: "normal" as const},
  {ms: 260, val: 0.92, type: "core" as const},
  {ms: 300, val: 1.0, type: "core" as const},
  {ms: 350, val: 0.62, type: "normal" as const},
  {ms: 410, val: 0.32, type: "normal" as const},
  {ms: 470, val: 0.19, type: "normal" as const},
  {ms: 530, val: 0.24, type: "lapse" as const},
  {ms: 610, val: 0.18, type: "lapse" as const},
  {ms: 700, val: 0.12, type: "lapse" as const},
  {ms: 800, val: 0.08, type: "lapse" as const},
];

export const Act02Science: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fTwos = onTwos(frame);

  // Exact Sarvam saaras:v4 timestamps (30 fps):
  //   0..328: "The gold standard ... psychomotor vigilance task (f=82..133). 10 minutes (f=144)... sleep research (f=247), aviation (f=275), and the military (f=304..319)."
  // 328..486: "We've compressed (f=343) those principles into a 60-second check (f=401..433) you can do every morning (f=452..473)."
  // 486..780: "Reaction time is the core signal (f=491..555). The slow tail (f=575..594), reactions over 500 milliseconds (f=629) called lapses (f=665), and false starts (f=696..719) are the markers of fatigue."
  const beat1 = frame < 328;
  const beat2 = frame >= 328 && frame < 486;
  const beat3 = frame >= 486;

  return (
    <AbsoluteFill>
      <PaperBackdrop mode="light" />

      {/* Audio cues synced to exact spoken words */}
      <Sequence from={60} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={82} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx-highlight.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={244} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={326} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx-wipe.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={360} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx-highlight.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={486} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={626} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>

      <div style={{position: "absolute", left: 76, top: 112, zIndex: 10}}>
        <PresenterCard
          videoSrc="clips/clip2.mp4"
          tag="02 · THE GOLD STANDARD"
          subtitle="Psychomotor Vigilance Task"
          width={470}
          height={854}
          accentColor={theme.voxYellow}
          tiltDeg={0.6}
        />
      </div>

      {/* Beat 1 (f=0..328): Basner & Dinges (2011) Sleep + domain stamps on exact words */}
      {beat1 && (
        <div
          style={{
            position: "absolute",
            left: 604,
            right: 76,
            top: 96,
            bottom: 84,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <ResearchPaperCard
            journal="SLEEP · VOL. 34, NO. 5"
            meta="Basner & Dinges (2011) · pp. 581–591"
            title="Maximizing Sensitivity of the Psychomotor Vigilance Test (PVT) to Sleep Loss"
            authors="Mathias Basner, MD, PhD & David F. Dinges, PhD — University of Pennsylvania"
            abstractLead="The psychomotor vigilance test is among the most widely used measures of behavioral alertness across"
            highlightLine="10-min PVT assessments capturing response speed and lapses (>500 ms) during sleep deprivation."
            abstractTail="Metrics in the lapse domain and slowest 10% tail show superior sensitivity to neurobehavioral fatigue."
            cardDelay={16}
            highlightDelay={82}
            tiltDeg={-0.9}
            width={1180}
          />

          <div style={{display: "flex", gap: 22, paddingLeft: 12}}>
            {[
              {label: "SLEEP RESEARCH", sub: "Clinical Lab Gold Standard", delay: 244},
              {label: "AVIATION", sub: "Cockpit Fatigue Risk", delay: 274},
              {label: "MILITARY", sub: "Sustained Operations", delay: 300},
            ].map((item, idx) => (
              <PaperCutout
                key={item.label}
                delay={item.delay}
                tiltDeg={idx % 2 === 0 ? -1.4 : 1.2}
                tape
                bg="#1E1A16"
                borderColor="#1E1A16"
                style={{padding: "18px 26px", flex: 1}}
              >
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontWeight: 800,
                    fontSize: 22,
                    color: theme.voxYellow,
                    letterSpacing: "0.06em",
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 15,
                    color: theme.paperSurface,
                    marginTop: 4,
                  }}
                >
                  {item.sub}
                </div>
              </PaperCutout>
            ))}
          </div>
        </div>
      )}

      {/* Beat 2 (f=328..486): "We've compressed those principles into a 60-second check..." */}
      {beat2 && (
        <div
          style={{
            position: "absolute",
            left: 604,
            right: 76,
            top: 96,
            bottom: 84,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 30,
          }}
        >
          <ResearchPaperCard
            journal="ACTA ASTRONAUTICA · VOL. 69"
            meta="Basner, Mollicone & Dinges (2011)"
            title="Validity and Sensitivity of a Brief Psychomotor Vigilance Test (PVT-B)"
            authors="M. Basner, D. Mollicone, D. F. Dinges — NASA / NSBRI Operational Study"
            abstractLead="While a standard 10-minute PVT is impractical in daily operations, we validated a"
            highlightLine="brief operational PVT protocol preserving high sensitivity to total and partial sleep loss"
            abstractTail="using reciprocal response speed and attention lapses."
            cardDelay={330}
            highlightDelay={358}
            tiltDeg={0.8}
            width={1180}
          />

          <PaperCutout
            delay={388}
            tiltDeg={-0.6}
            tornEdge
            bg="#FFFFFF"
            style={{padding: "28px 40px", width: 1180}}
          >
            <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
              <div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 15,
                    color: theme.paperMuted,
                    letterSpacing: "0.1em",
                  }}
                >
                  LAB PROTOCOL
                </div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontWeight: 700,
                    fontSize: 58,
                    color: theme.paperMuted,
                    textDecoration: "line-through",
                    textDecorationColor: theme.voxRed,
                    textDecorationThickness: "5px",
                  }}
                >
                  10:00
                </div>
              </div>

              <InkStroke type="arrow" width={220} height={64} delay={396} duration={12} />

              <div
                style={{
                  backgroundColor: theme.slateBg,
                  padding: "20px 34px",
                  borderRadius: 8,
                  border: `3px solid ${theme.voxYellow}`,
                }}
              >
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 15,
                    color: theme.voxYellow,
                    letterSpacing: "0.1em",
                  }}
                >
                  ALUVA MORNING CHECK
                </div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontWeight: 800,
                    fontSize: 64,
                    color: "#FFFFFF",
                    lineHeight: 1.05,
                  }}
                >
                  60 sec
                </div>
              </div>
            </div>
          </PaperCutout>
        </div>
      )}

      {/* Beat 3 (f=486..780): "Reaction time is the core signal (491). Slow tail (575), >500ms lapses (629), false starts (696)." */}
      {beat3 && (
        <div
          style={{
            position: "absolute",
            left: 604,
            right: 76,
            top: 96,
            bottom: 84,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <PaperCutout
            delay={488}
            tiltDeg={-0.4}
            tornEdge
            tape
            bg="#FFFFFF"
            style={{padding: "36px 42px", width: 1180}}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginBottom: 24,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 15,
                    color: theme.nightBlue,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                  }}
                >
                  REACTION TIME DISTRIBUTION · CORE SIGNAL
                </div>
                <h3
                  style={{
                    margin: "6px 0 0",
                    fontFamily: fonts.serif,
                    fontWeight: 700,
                    fontSize: 38,
                    color: theme.paperInk,
                  }}
                >
                  Fatigue hides in the{" "}
                  <HighlighterSweep delay={572} duration={16} color={theme.voxYellow}>
                    slow tail
                  </HighlighterSweep>
                </h3>
              </div>
              <div style={{fontFamily: fonts.mono, fontSize: 16, color: theme.paperMuted}}>
                Threshold: 500 ms = Lapse
              </div>
            </div>

            <div
              style={{
                position: "relative",
                height: 360,
                display: "flex",
                alignItems: "flex-end",
                gap: 14,
                padding: "36px 18px 46px",
                borderBottom: `2.5px solid ${theme.paperInk}`,
                backgroundColor: "#FAF8F3",
              }}
            >
              {HISTOGRAM_BINS.map((bin, idx) => {
                const barProg = spring({
                  frame: Math.max(0, fTwos - (498 + idx * 3)),
                  fps,
                  config: {damping: 16, stiffness: 200},
                });
                const h = Math.round(bin.val * 260 * barProg);
                const bg =
                  bin.type === "false"
                    ? theme.voxRed
                    : bin.type === "lapse"
                      ? theme.voxYellowDeep
                      : bin.type === "core"
                        ? theme.nightBlue
                        : "#9CA7B8";
                return (
                  <div
                    key={bin.ms}
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: h,
                        backgroundColor: bg,
                        borderRadius: "4px 4px 0 0",
                        border: bin.type === "lapse" ? `2px solid ${theme.voxRed}` : "none",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: 10,
                        fontFamily: fonts.mono,
                        fontSize: 14,
                        color: theme.paperMuted,
                      }}
                    >
                      {bin.ms}
                    </div>
                  </div>
                );
              })}

              {/* 500 ms vertical lapse boundary at "500 milliseconds called lapses" (f=629) */}
              <div
                style={{
                  position: "absolute",
                  left: "65.5%",
                  top: 12,
                  bottom: 0,
                  borderLeft: `3.5px dashed ${theme.voxRed}`,
                  opacity: interpolate(frame, [624, 640], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div
                  style={{
                    marginLeft: 10,
                    backgroundColor: theme.voxRed,
                    color: "#FFFFFF",
                    fontFamily: fonts.mono,
                    fontWeight: 700,
                    fontSize: 15,
                    padding: "5px 12px",
                    borderRadius: 4,
                    whiteSpace: "nowrap",
                  }}
                >
                  LAPSES &gt; 500 ms
                </div>
              </div>

              {/* False start callout right at "and false starts" (f=696) */}
              <div
                style={{
                  position: "absolute",
                  left: 16,
                  top: 18,
                  backgroundColor: theme.band.redTint,
                  border: `2px solid ${theme.voxRed}`,
                  color: theme.voxRed,
                  fontFamily: fonts.mono,
                  fontWeight: 700,
                  fontSize: 15,
                  padding: "6px 12px",
                  borderRadius: 4,
                  opacity: interpolate(frame, [692, 706], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                FALSE STARTS (&lt;100 ms)
              </div>
            </div>
          </PaperCutout>
        </div>
      )}

      <PaperSlideWipe startFrame={324} duration={12} color={theme.paperSurface} direction="left" />
    </AbsoluteFill>
  );
};
