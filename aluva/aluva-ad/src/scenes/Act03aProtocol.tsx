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
  PaperBackdrop,
  PaperCutout,
  PhoneMockup,
} from "../components/VoxPrimitives";
import {fonts, onTwos, theme} from "../theme";
import type {SceneProps} from "./types";

export const Act03aProtocol: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fTwos = onTwos(frame);

  // 0..80: First 45s PVT dot stimulus + live pvt_dots.mp4
  // 80..155: Go/No-Go block — Tap filled dots, ignore hollow rings
  const isGoNoGo = frame >= 80;

  const dotPulse = spring({
    frame: Math.max(0, (fTwos % 36) - 6),
    fps,
    config: {damping: 12, stiffness: 280},
  });

  return (
    <AbsoluteFill>
      <PaperBackdrop mode="dark" />

      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile("audio/sfx-wipe.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={18} durationInFrames={10}>
        <Audio src={staticFile("audio/sfx-tap.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={54} durationInFrames={10}>
        <Audio src={staticFile("audio/sfx-tap.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={82} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.5} />
      </Sequence>

      <div
        style={{
          position: "absolute",
          inset: "74px 96px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 64,
        }}
      >
        {/* Left: Actual live Android PVT stimulus recording */}
        <PhoneMockup
          videoSrc="app/pvt_dots.mp4"
          caption="REAL ON-PHONE TEST"
          accentColor={theme.voxYellow}
          height={790}
          delay={0}
          tiltDeg={-1}
        />

        {/* Right: Kinetic Vox explanation of the 60s split */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              alignSelf: "flex-start",
              backgroundColor: theme.voxYellow,
              color: theme.paperInk,
              fontFamily: fonts.mono,
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "0.1em",
              padding: "8px 18px",
              borderRadius: 4,
            }}
          >
            {isGoNoGo ? "00:45 – 01:00 · INHIBITORY CONTROL" : "00:00 – 00:45 · RANDOM PVT"}
          </div>

          <h2
            style={{
              margin: 0,
              fontFamily: fonts.serif,
              fontWeight: 700,
              fontSize: 64,
              lineHeight: 1.08,
              color: theme.slateInk,
            }}
          >
            {isGoNoGo
              ? "Tap filled dots. Ignore hollow rings."
              : "A dot appears at random. Tap fast."}
          </h2>

          {!isGoNoGo ? (
            <PaperCutout
              delay={6}
              tiltDeg={0.8}
              tornEdge
              bg="#FFFFFF"
              style={{
                padding: "38px 44px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{display: "flex", alignItems: "center", gap: 32}}>
                <div
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: "50%",
                    backgroundColor: "#0D0D0D",
                    transform: `scale(${interpolate(dotPulse, [0, 1], [0.2, 1])})`,
                  }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: fonts.sans,
                      fontWeight: 700,
                      fontSize: 30,
                      color: theme.paperInk,
                    }}
                  >
                    Random Interval Stimulus
                  </div>
                  <div
                    style={{
                      fontFamily: fonts.mono,
                      fontSize: 18,
                      color: theme.paperMuted,
                      marginTop: 6,
                    }}
                  >
                    ISI 1.2 s – 3.8 s · Monotonic clock
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontFamily: fonts.mono,
                  fontWeight: 700,
                  fontSize: 38,
                  color: theme.nightBlue,
                }}
              >
                268 ms
              </div>
            </PaperCutout>
          ) : (
            <div style={{display: "flex", gap: 28}}>
              <PaperCutout
                delay={82}
                tiltDeg={-1.2}
                tornEdge
                tape
                bg="#FFFFFF"
                style={{
                  flex: 1,
                  padding: "34px 28px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: "50%",
                    backgroundColor: "#0D0D0D",
                  }}
                />
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontWeight: 800,
                    fontSize: 28,
                    color: theme.band.greenLight,
                  }}
                >
                  GO · TAP ✓
                </div>
                <div style={{fontFamily: fonts.mono, fontSize: 15, color: theme.paperMuted}}>
                  Filled stimulus
                </div>
              </PaperCutout>

              <PaperCutout
                delay={94}
                tiltDeg={1.4}
                tornEdge
                tape
                bg="#FFF8F6"
                style={{
                  flex: 1,
                  padding: "34px 28px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: "50%",
                    border: "12px solid #0D0D0D",
                    boxSizing: "border-box",
                  }}
                />
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontWeight: 800,
                    fontSize: 28,
                    color: theme.voxRed,
                  }}
                >
                  NO-GO · IGNORE ✕
                </div>
                <div style={{fontFamily: fonts.mono, fontSize: 15, color: theme.paperMuted}}>
                  Hollow decoy ring
                </div>
              </PaperCutout>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
