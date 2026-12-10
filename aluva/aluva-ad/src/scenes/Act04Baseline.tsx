import React from "react";
import {Audio} from "@remotion/media";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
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
import {fonts, theme} from "../theme";
import type {SceneProps} from "./types";

export const Act04Baseline: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();

  // Exact Sarvam saaras:v4 timestamps (30 fps):
  //   0..324: "Aluva pairs your reaction and eyelid signals (f=45..96) with your rolling sleep and training history (f=113..172) and measures your result against your own recent baseline (f=232..269), not a generic average (f=277..312)."
  // 324..591: "Timing adapts to the device (f=329..374), so a ₹7000 phone (f=389..429) is held to the same standard (f=450..477) as a flagship (f=487..504). No watch (f=516), no strap (f=541), no internet (f=568)."
  const isParity = frame >= 324;

  return (
    <AbsoluteFill>
      <PaperBackdrop mode="light" />

      <Sequence from={110} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx-highlight.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={212} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={320} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx-wipe.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={514} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={540} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={566} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>

      <div style={{position: "absolute", right: 76, top: 112, zIndex: 10}}>
        <PresenterCard
          videoSrc="clips/clip5.mp4"
          tag="05 · PERSONAL BASELINE"
          subtitle="Adaptive Timing · Any Device"
          width={470}
          height={854}
          accentColor={theme.nightBlue}
          tiltDeg={0.7}
        />
      </div>

      {!isParity ? (
        <div
          style={{
            position: "absolute",
            left: 76,
            right: 604,
            top: 84,
            bottom: 76,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <ResearchPaperCard
            journal="AVIAT SPACE ENVIRON MED · VOL. 75, NO. 3"
            meta="Hursh et al. (2004) · SAFTE Model"
            title="Fatigue Models for Applied Research in Warfighting"
            authors="S. R. Hursh, D. P. Redmond, M. L. Johnson, D. R. Thorne, G. Belenky"
            abstractLead="Combines homeostatic sleep reservoir depletion, 24-hour circadian oscillation, and sleep inertia to"
            highlightLine="predict cognitive readiness from rolling sleep and workload history."
            abstractTail="Aluva calibrates those signals against your own 7-day rolling baseline."
            cardDelay={14}
            highlightDelay={112}
            tiltDeg={-0.6}
            width={1180}
          />

          <div style={{display: "flex", gap: 24, alignItems: "stretch"}}>
            <PaperCutout
              delay={212}
              tiltDeg={-1}
              tornEdge
              bg="#FFFFFF"
              style={{flex: 1.15, padding: "24px 28px"}}
            >
              <div
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 15,
                  color: theme.nightBlue,
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                7-DAY PERSONAL BASELINE
              </div>
              <div
                style={{
                  fontFamily: fonts.serif,
                  fontWeight: 700,
                  fontSize: 34,
                  color: theme.paperInk,
                  lineHeight: 1.18,
                }}
              >
                Measured against{" "}
                <HighlighterSweep delay={234} duration={16} color={theme.voxYellow}>
                  your own baseline
                </HighlighterSweep>
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: fonts.mono,
                  fontSize: 18,
                  color: theme.paperMuted,
                  opacity: interpolate(frame, [275, 290], [0.2, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <span style={{textDecoration: "line-through", color: theme.voxRed}}>
                  Generic population average
                </span>{" "}
                → <strong style={{color: theme.band.greenLight}}>Your rolling 7-day median</strong>
              </div>
            </PaperCutout>

            <PaperCutout
              delay={128}
              tiltDeg={1.2}
              bg="#10141C"
              borderColor="#2C3344"
              style={{flex: 0.9, padding: 16, display: "flex", alignItems: "center", gap: 18}}
            >
              <div
                style={{
                  width: 170,
                  height: 185,
                  borderRadius: 10,
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <Img
                  src={staticFile("app/rested_result_bottom.png")}
                  style={{
                    width: "100%",
                    height: 390,
                    objectFit: "cover",
                    objectPosition: "50% 0%",
                    transform: "translateY(-158px)",
                  }}
                />
              </div>
              <div>
                <div style={{fontFamily: fonts.mono, fontSize: 14, color: theme.skyBlue}}>
                  LIVE APP FUSION
                </div>
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontWeight: 700,
                    fontSize: 22,
                    color: "#F6F3EE",
                    marginTop: 6,
                  }}
                >
                  24h Circadian Curve
                </div>
                <div style={{fontFamily: fonts.mono, fontSize: 14, color: theme.slateMuted, marginTop: 6}}>
                  35% Schedule · 35% PVT · 30% Eyes
                </div>
              </div>
            </PaperCutout>
          </div>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 76,
            right: 604,
            top: 84,
            bottom: 76,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: fonts.mono,
                fontSize: 17,
                fontWeight: 700,
                color: theme.nightBlue,
                letterSpacing: "0.1em",
              }}
            >
              DEVICE-ADAPTIVE TIMING
            </div>
            <h2
              style={{
                margin: "8px 0 0",
                fontFamily: fonts.serif,
                fontWeight: 700,
                fontSize: 54,
                lineHeight: 1.08,
                color: theme.paperInk,
              }}
            >
              A ₹7,000 phone held to the{" "}
              <HighlighterSweep delay={450} duration={16} color={theme.voxYellow}>
                same standard
              </HighlighterSweep>{" "}
              as a flagship.
            </h2>
          </div>

          <div style={{display: "flex", alignItems: "center", gap: 22}}>
            <PaperCutout
              delay={382}
              tiltDeg={-1}
              tornEdge
              tape
              bg="#FFFFFF"
              style={{flex: 1, padding: "26px 28px"}}
            >
              <div style={{fontFamily: fonts.mono, fontSize: 15, color: theme.voxRed, fontWeight: 700}}>
                ENTRY ANDROID · ₹7,000
              </div>
              <div
                style={{
                  fontFamily: fonts.sans,
                  fontWeight: 800,
                  fontSize: 32,
                  color: theme.paperInk,
                  marginTop: 6,
                }}
              >
                Performance Tier C
              </div>
              <div
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 17,
                  color: theme.paperMuted,
                  marginTop: 10,
                }}
              >
                15 fps · CPU · p90 57 ms · Prior 350 ms
              </div>
            </PaperCutout>

            <div
              style={{
                fontFamily: fonts.sans,
                fontWeight: 900,
                fontSize: 56,
                color: theme.nightBlue,
                opacity: interpolate(frame, [444, 456], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              =
            </div>

            <PaperCutout
              delay={448}
              tiltDeg={1}
              tornEdge
              tape
              bg="#FFFFFF"
              style={{flex: 1, padding: "26px 28px"}}
            >
              <div
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 15,
                  color: theme.band.greenLight,
                  fontWeight: 700,
                }}
              >
                FLAGSHIP · PRO DISPLAY
              </div>
              <div
                style={{
                  fontFamily: fonts.sans,
                  fontWeight: 800,
                  fontSize: 32,
                  color: theme.paperInk,
                  marginTop: 6,
                }}
              >
                Performance Tier A
              </div>
              <div
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 17,
                  color: theme.paperMuted,
                  marginTop: 10,
                }}
              >
                120 Hz · Relative ΔRT normalized
              </div>
            </PaperCutout>
          </div>

          {/* Exact pops on "No watch (516), no strap (541), no internet (568)" */}
          <div style={{display: "flex", gap: 20, marginTop: 8}}>
            {[
              {label: "NO WATCH", delay: 514},
              {label: "NO STRAP", delay: 540},
              {label: "NO INTERNET", delay: 566},
            ].map((item) => (
              <PaperCutout
                key={item.label}
                delay={item.delay}
                tiltDeg={-0.5}
                bg={theme.slateBg}
                borderColor={theme.voxYellow}
                style={{
                  flex: 1,
                  padding: "20px 22px",
                  textAlign: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontWeight: 800,
                    fontSize: 26,
                    color: theme.voxYellow,
                    letterSpacing: "0.05em",
                  }}
                >
                  {item.label}
                </div>
                <InkStroke
                  type="underline"
                  width={180}
                  height={16}
                  delay={item.delay + 6}
                  duration={10}
                  color={theme.voxRed}
                  style={{margin: "4px auto 0", display: "block"}}
                />
              </PaperCutout>
            ))}
          </div>
        </div>
      )}

      <PaperSlideWipe startFrame={318} duration={12} color={theme.paperSurface} direction="up" />
    </AbsoluteFill>
  );
};
