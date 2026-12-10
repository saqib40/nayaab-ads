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
  PaperBackdrop,
  PaperCutout,
  PhoneMockup,
  PresenterCard,
} from "../components/VoxPrimitives";
import {fonts, theme} from "../theme";
import type {SceneProps} from "./types";

export const Act05Athlete: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();

  // Exact Sarvam saaras:v4 timestamps (30 fps):
  //   0..90: "A rested athlete gets push heavy (f=66..82)" -> live rested_run.mp4 snaps to Rested 89 at f=68!
  //  93..205: "plus their best training window, 4 o'clock to 7 o'clock (f=124..196)" -> Peak window card at f=124!
  // 212..348: "An overtrained one (f=218), short sleep and heavy load (f=254..291), gets technique only (f=316..344)."
  // 358..471: "Democratizing the data that only top athletes could afford (f=360..469)."
  const showRestedResult = frame >= 68;
  const showOvertrained = frame >= 214;
  const showTagline = frame >= 360;

  return (
    <AbsoluteFill>
      <PaperBackdrop mode="dark" />

      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile("audio/sfx-wipe.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={68} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={124} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={214} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={360} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx-alert.wav")} volume={0.35} />
      </Sequence>

      <div style={{position: "absolute", left: 76, top: 112, zIndex: 10}}>
        <PresenterCard
          videoSrc="clips/clip6.mp4"
          tag="06 · ATHLETE MODE"
          subtitle="Green vs. Amber Prescriptions"
          width={470}
          height={854}
          accentColor={theme.band.greenDark}
          mode="dark"
          tiltDeg={-0.6}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 590,
          right: 76,
          top: 72,
          bottom: 72,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 22,
        }}
      >
        <div style={{display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 46}}>
          {/* Rested Athlete Phone: plays live test f=0..68, snaps to 89 Push heavy right at "push heavy" (f=68) */}
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 14}}>
            {!showRestedResult ? (
              <PhoneMockup
                videoSrc="app/rested_run.mp4"
                caption="RESTED ATHLETE · RUNNING CHECK"
                accentColor={theme.band.greenDark}
                height={660}
                delay={0}
                tiltDeg={-1}
              />
            ) : (
              <PhoneMockup
                imageSrc="app/rested_result_top.png"
                caption="89 · PUSH HEAVY · GREEN"
                accentColor={theme.band.greenDark}
                height={660}
                delay={0}
                tiltDeg={-1}
              />
            )}

            <PaperCutout
              delay={124}
              tiltDeg={-1.2}
              bg={theme.band.greenTint}
              borderColor={theme.band.greenLight}
              style={{padding: "12px 22px"}}
            >
              <div
                style={{
                  fontFamily: fonts.mono,
                  fontWeight: 700,
                  fontSize: 18,
                  color: theme.band.greenLight,
                }}
              >
                PEAK WINDOW: 16:30 – 19:00
              </div>
            </PaperCutout>
          </div>

          {/* Overtrained Lifter Phone pops right at "An overtrained one" (f=214) */}
          {showOvertrained && (
            <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 14}}>
              <PhoneMockup
                imageSrc="app/overtrained_result_top.png"
                caption="60 · TECHNIQUE ONLY · AMBER"
                accentColor={theme.band.amberDark}
                height={660}
                delay={214}
                tiltDeg={1.2}
              />

              <PaperCutout
                delay={252}
                tiltDeg={1.2}
                bg={theme.band.amberTint}
                borderColor={theme.band.amberLight}
                style={{padding: "12px 22px"}}
              >
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontWeight: 700,
                    fontSize: 18,
                    color: theme.band.amberLight,
                  }}
                >
                  5.5 h SLEEP × 3 · HEAVY LOAD (RPE 9)
                </div>
              </PaperCutout>
            </div>
          )}
        </div>

        {/* Editorial Democratisation Banner right at "Democratizing..." (f=360) */}
        {showTagline && (
          <div
            style={{
              alignSelf: "center",
              backgroundColor: theme.voxYellow,
              color: theme.paperInk,
              padding: "16px 34px",
              borderRadius: 6,
              fontFamily: fonts.serif,
              fontWeight: 700,
              fontSize: 34,
              letterSpacing: "-0.01em",
              boxShadow: "0 14px 36px rgba(0,0,0,0.4)",
              opacity: interpolate(frame, [360, 374], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(frame, [360, 376], [16, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          >
            Democratising the data only top athletes could afford.
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
