import React from "react";
import {Audio} from "@remotion/media";
import {
  AbsoluteFill,
  Img,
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
  PhoneMockup,
  PresenterCard,
} from "../components/VoxPrimitives";
import {fonts, onTwos, theme} from "../theme";
import type {SceneProps} from "./types";

export const Act01Gap: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fTwos = onTwos(frame);

  // Exact Sarvam saaras:v4 timestamps (30 fps):
  //   0..292: "Knowing whether your body is recovered or one hard session from injury (f=109) normally takes a wearable (f=160) costing tens of thousands of rupees (f=202..241) plus a subscription (f=252..279)."
  // 292..394: "Elite athletes have it (f=300..335), everyone else guesses (f=347..386)."
  // 394..474: "Aluva puts that on any phone for free (f=399..474)."
  const showReceipt = frame < 292;
  const showContrast = frame >= 292 && frame < 394;
  const isAluvaReveal = frame >= 394;

  const revealSpring = spring({
    frame: Math.max(0, frame - 398),
    fps,
    config: {damping: 18, stiffness: 160},
  });

  return (
    <AbsoluteFill>
      <PaperBackdrop mode={isAluvaReveal ? "dark" : "light"} />

      {/* SFX synced exactly to spoken phrase hits */}
      <Sequence from={156} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={292} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={347} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={390} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx-wipe.wav")} volume={0.5} />
      </Sequence>

      <div style={{position: "absolute", left: 84, top: 112, zIndex: 10}}>
        <PresenterCard
          videoSrc="clips/clip1.mp4"
          tag="01 · THE RECOVERY GAP"
          subtitle="Aluva Explainer"
          width={480}
          height={854}
          accentColor={isAluvaReveal ? theme.skyBlue : theme.voxYellow}
          mode={isAluvaReveal ? "dark" : "light"}
          tiltDeg={-0.8}
        />
      </div>

      {/* Beat 1 (f=0..292): Question + Wearable Receipt appearing right at "a wearable" (f=156) */}
      {showReceipt && (
        <div
          style={{
            position: "absolute",
            left: 630,
            right: 84,
            top: 120,
            bottom: 100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 36,
          }}
        >
          <div style={{display: "flex", flexDirection: "column", gap: 14}}>
            <div
              style={{
                fontFamily: fonts.mono,
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: "0.12em",
                color: theme.voxRed,
                textTransform: "uppercase",
              }}
            >
              THE DAILY QUESTION
            </div>
            <h1
              style={{
                margin: 0,
                fontFamily: fonts.serif,
                fontWeight: 700,
                fontSize: 64,
                lineHeight: 1.08,
                color: theme.paperInk,
                letterSpacing: "-0.02em",
              }}
            >
              Recovered — or one hard session from{" "}
              <HighlighterSweep delay={102} duration={14} color={theme.voxYellow}>
                injury?
              </HighlighterSweep>
            </h1>
          </div>

          <PaperCutout
            delay={154}
            tiltDeg={1.4}
            tornEdge
            tape
            bg="#FCFBF7"
            style={{padding: "32px 40px", width: 920}}
          >
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 16,
                    color: theme.paperMuted,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: 8,
                  }}
                >
                  TYPICAL RECOVERY STACK
                </div>
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontWeight: 700,
                    fontSize: 34,
                    color: theme.paperInk,
                  }}
                >
                  Dedicated Wearable + Monthly Plan
                </div>
              </div>

              <div style={{position: "relative", padding: "10px 22px"}}>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontWeight: 700,
                    fontSize: 48,
                    color: theme.voxRed,
                    opacity: interpolate(frame, [198, 208], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  ₹30,000+
                </div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 18,
                    color: theme.paperMuted,
                    textAlign: "right",
                    opacity: interpolate(frame, [248, 258], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  + ongoing subscription
                </div>
                <InkStroke
                  type="circle"
                  width={260}
                  height={72}
                  delay={204}
                  duration={14}
                  color={theme.voxRed}
                  strokeWidth={5}
                  style={{position: "absolute", left: -2, top: -4}}
                />
              </div>
            </div>
          </PaperCutout>
        </div>
      )}

      {/* Beat 2 (f=292..394): "Elite athletes have it (300), everyone else guesses (347)." */}
      {showContrast && (
        <div
          style={{
            position: "absolute",
            left: 630,
            right: 84,
            top: 140,
            bottom: 100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 32,
          }}
        >
          <div style={{display: "flex", gap: 32, alignItems: "stretch"}}>
            <PaperCutout
              delay={292}
              tiltDeg={-1.2}
              tornEdge
              tape
              bg="#FFFFFF"
              style={{flex: 1, padding: "36px 32px"}}
            >
              <div
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 15,
                  letterSpacing: "0.1em",
                  color: theme.band.greenLight,
                  fontWeight: 700,
                  marginBottom: 12,
                }}
              >
                PROS & LABS
              </div>
              <div
                style={{
                  fontFamily: fonts.serif,
                  fontWeight: 700,
                  fontSize: 44,
                  lineHeight: 1.12,
                  color: theme.paperInk,
                  marginBottom: 18,
                }}
              >
                Elite athletes have it.
              </div>
              <div
                style={{
                  display: "inline-block",
                  backgroundColor: theme.band.greenTint,
                  color: theme.band.greenLight,
                  fontFamily: fonts.mono,
                  fontSize: 17,
                  fontWeight: 600,
                  padding: "8px 16px",
                  borderRadius: 4,
                }}
              >
                ✓ DAILY CNS TRACKING
              </div>
            </PaperCutout>

            <PaperCutout
              delay={345}
              tiltDeg={1.5}
              tornEdge
              tape
              bg="#FFF9F6"
              borderColor="rgba(178, 59, 48, 0.35)"
              style={{flex: 1, padding: "36px 32px"}}
            >
              <div
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 15,
                  letterSpacing: "0.1em",
                  color: theme.voxRed,
                  fontWeight: 700,
                  marginBottom: 12,
                }}
              >
                99% OF ATHLETES & CREWS
              </div>
              <div
                style={{
                  fontFamily: fonts.serif,
                  fontWeight: 700,
                  fontSize: 44,
                  lineHeight: 1.12,
                  color: theme.paperInk,
                  marginBottom: 22,
                }}
              >
                Everyone else...
              </div>
              <div
                style={{
                  display: "inline-block",
                  border: `4px solid ${theme.voxRed}`,
                  color: theme.voxRed,
                  fontFamily: fonts.sans,
                  fontWeight: 800,
                  fontSize: 32,
                  letterSpacing: "0.08em",
                  padding: "8px 20px",
                  transform: `rotate(-3deg) scale(${interpolate(
                    Math.min(1, Math.max(0, (fTwos - 366) / 8)),
                    [0, 1],
                    [1.25, 1],
                  )})`,
                  opacity: fTwos >= 366 ? 1 : 0,
                }}
              >
                GUESSES.
              </div>
            </PaperCutout>
          </div>
        </div>
      )}

      {/* Beat 3 (f=394..474): "Aluva puts that on any phone for free." */}
      {isAluvaReveal && (
        <div
          style={{
            position: "absolute",
            left: 630,
            right: 84,
            top: 90,
            bottom: 80,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 40,
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 22,
              opacity: Math.min(1, revealSpring * 1.4),
              transform: `translateY(${interpolate(revealSpring, [0, 1], [24, 0])}px)`,
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 18}}>
              <Img
                src={staticFile("brand/aluva-icon.png")}
                style={{width: 78, height: 78, borderRadius: 18}}
              />
              <div>
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontWeight: 800,
                    fontSize: 54,
                    letterSpacing: "-0.03em",
                    color: theme.slateInk,
                    lineHeight: 1,
                  }}
                >
                  aluva
                </div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 16,
                    color: theme.skyBlue,
                    marginTop: 6,
                  }}
                >
                  CNS READINESS · OFFLINE-FIRST
                </div>
              </div>
            </div>

            <h2
              style={{
                margin: 0,
                fontFamily: fonts.serif,
                fontWeight: 700,
                fontSize: 56,
                lineHeight: 1.08,
                color: theme.slateInk,
              }}
            >
              Puts that in{" "}
              <span style={{color: theme.voxYellow}}>any phone, for free.</span>
            </h2>

            <div style={{display: "flex", gap: 12, flexWrap: "wrap"}}>
              {["NO WEARABLE", "NO SUBSCRIPTION", "60-SECOND CHECK"].map((pill) => (
                <div
                  key={pill}
                  style={{
                    backgroundColor: theme.slateSurface,
                    border: `1px solid ${theme.slateRule}`,
                    color: theme.sand,
                    fontFamily: fonts.mono,
                    fontSize: 15,
                    fontWeight: 600,
                    padding: "8px 16px",
                    borderRadius: 999,
                  }}
                >
                  {pill}
                </div>
              ))}
            </div>
          </div>

          <PhoneMockup
            imageSrc="app/rested_result_top.png"
            caption="LIVE ANDROID BUILD"
            accentColor={theme.band.greenDark}
            height={740}
            delay={398}
            tiltDeg={1.2}
          />
        </div>
      )}

      <PaperSlideWipe startFrame={390} duration={12} color={theme.paperBg} direction="up" />
    </AbsoluteFill>
  );
};
