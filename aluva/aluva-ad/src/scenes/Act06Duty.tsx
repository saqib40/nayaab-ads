import React from "react";
import {Audio} from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  InkStroke,
  PaperBackdrop,
  PaperCutout,
  PhoneMockup,
  PresenterCard,
} from "../components/VoxPrimitives";
import {fonts, theme} from "../theme";
import type {SceneProps} from "./types";

export const Act06Duty: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();

  // Exact Sarvam saaras:v4 timestamps (30 fps):
  //   0..202: "The same check works where fatigue is dangerous (f=24..106). Take a loco pilot (f=117..144) on a 3rd straight night turn (f=152..191)."
  // 202..272: "Before sign-on, Aluva flags them as..." (live loco_run.mp4)
  // 272..452: "...unfit for duty (f=273..301) because their eyes stayed closed (f=329..369) long enough to count as a microsleep (f=419..441)."
  // 456..600: "It spots what the roster can't (f=456..504), before the shift begins (f=512..549), not after the incident (f=559..595)."
  const isRun = frame >= 200 && frame < 272;
  const isVerdict = frame >= 272;
  const isClosingLine = frame >= 456;

  // Microsleep waveform shades right as she says "stayed closed ... microsleep" (f=335..435)
  const dipProgress = interpolate(frame, [335, 425], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <PaperBackdrop mode="dark" />

      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile("audio/sfx-wipe.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={115} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={272} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx-alert.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={456} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>

      <div style={{position: "absolute", right: 76, top: 112, zIndex: 10}}>
        <PresenterCard
          videoSrc="clips/clip7.mp4"
          tag="07 · SAFETY-CRITICAL DUTY"
          subtitle="Rail & Shift Operations"
          width={470}
          height={854}
          accentColor={theme.band.redDark}
          mode="dark"
          tiltDeg={0.6}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 76,
          right: 604,
          top: 76,
          bottom: 76,
          display: "flex",
          alignItems: "center",
          gap: 44,
        }}
      >
        {!isRun && !isVerdict && (
          <PhoneMockup
            imageSrc="app/history.png"
            caption="DUTY HISTORY · 3 NIGHT TURNS"
            accentColor={theme.band.redDark}
            height={760}
            delay={12}
            tiltDeg={-1}
          />
        )}

        {isRun && (
          <Sequence from={200} durationInFrames={72} layout="none">
            <PhoneMockup
              videoSrc="app/loco_run.mp4"
              caption="PRE SIGN-ON · 21:45 CHECK"
              accentColor={theme.band.redDark}
              height={760}
              delay={0}
              tiltDeg={-1}
            />
          </Sequence>
        )}

        {isVerdict && (
          <PhoneMockup
            imageSrc="app/loco_result_top.png"
            caption="46 · UNFIT FOR DUTY · OVERRIDE"
            accentColor={theme.band.redDark}
            height={760}
            delay={272}
            tiltDeg={-1}
          />
        )}

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 26,
          }}
        >
          <PaperCutout
            delay={115}
            tiltDeg={-0.8}
            bg="#261616"
            borderColor={theme.band.redDark}
            style={{padding: "24px 28px"}}
          >
            <div
              style={{
                fontFamily: fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                color: theme.band.redDark,
                letterSpacing: "0.1em",
              }}
            >
              LOCO PILOT · FREIGHT TURN 3
            </div>
            <div
              style={{
                fontFamily: fonts.serif,
                fontWeight: 700,
                fontSize: 38,
                color: theme.slateInk,
                lineHeight: 1.15,
                marginTop: 8,
              }}
            >
              {isVerdict ? "Flagged: Unfit for duty" : "Third straight night turn"}
            </div>
            <div
              style={{
                fontFamily: fonts.mono,
                fontSize: 17,
                color: theme.slateMuted,
                marginTop: 10,
              }}
            >
              {isVerdict
                ? "1 microsleep detected (eyes closed ≥ 500 ms) → Hard override to Red"
                : "Daytime rest 08:00–15:00 · Cumulative circadian sleep debt"}
            </div>
          </PaperCutout>

          {/* Ocular waveform appears right when she mentions "eyes stayed closed" (f=320) */}
          <PaperCutout
            delay={315}
            tiltDeg={0.7}
            bg={theme.slateSurface}
            borderColor={theme.slateRule}
            style={{padding: "22px 26px"}}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: fonts.mono,
                fontSize: 14,
                color: theme.slateMuted,
                marginBottom: 10,
              }}
            >
              <span>OCULAR TRACE · EAR(t)</span>
              <span style={{color: theme.band.redDark, fontWeight: 700}}>
                CLOSURE ≥ 500 ms = MICROSLEEP
              </span>
            </div>

            <svg width="100%" height="120" viewBox="0 0 600 120">
              <line
                x1="0"
                y1="82"
                x2="600"
                y2="82"
                stroke={theme.voxRed}
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                d="M 0 32 L 70 30 L 82 68 L 94 31 L 190 29 L 204 72 L 218 30 L 295 34 L 315 104 L 415 104 L 435 34 L 520 32 L 534 74 L 548 32 L 600 32"
                fill="none"
                stroke={theme.skyBlue}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <rect
                x="312"
                y="82"
                width={106 * dipProgress}
                height="32"
                fill="rgba(224, 122, 106, 0.35)"
              />
              {dipProgress > 0.6 && (
                <>
                  <text
                    x="365"
                    y="18"
                    textAnchor="middle"
                    fill={theme.band.redDark}
                    fontSize="13"
                    fontFamily={fonts.mono}
                    fontWeight="700"
                  >
                    MICROSLEEP
                  </text>
                  <text
                    x="365"
                    y="66"
                    textAnchor="middle"
                    fill={theme.band.redDark}
                    fontSize="16"
                    fontFamily={fonts.mono}
                    fontWeight="700"
                  >
                    680 ms
                  </text>
                </>
              )}
            </svg>
          </PaperCutout>

          {/* Closing thesis quote synced to "It spots what the roster can't, before the shift begins (512), not after the incident (559)." */}
          {isClosingLine && (
            <div style={{position: "relative", paddingTop: 8}}>
              <div
                style={{
                  fontFamily: fonts.serif,
                  fontWeight: 700,
                  fontSize: 42,
                  lineHeight: 1.15,
                  color: theme.slateInk,
                  opacity: interpolate(frame, [456, 470], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                Spots what the roster can&apos;t —{" "}
                <span style={{color: theme.voxYellow}}>before the shift begins</span>, not after the
                incident.
              </div>
              <InkStroke
                type="underline"
                width={380}
                height={18}
                delay={512}
                duration={14}
                color={theme.voxYellow}
                style={{marginTop: 6}}
              />
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
