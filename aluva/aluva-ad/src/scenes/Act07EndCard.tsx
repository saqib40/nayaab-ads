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
  PaperBackdrop,
  PaperCutout,
  PaperSlideWipe,
} from "../components/VoxPrimitives";
import {fonts, theme} from "../theme";
import type {SceneProps} from "./types";

export const Act07EndCard: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const p = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 18, stiffness: 160},
  });

  return (
    <AbsoluteFill>
      <PaperBackdrop mode="light" />

      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile("audio/sfx-wipe.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={16} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx-alert.wav")} volume={0.45} />
      </Sequence>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          opacity: Math.min(1, p * 1.4),
          transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
        }}
      >
        <div style={{display: "flex", alignItems: "center", gap: 28}}>
          <Img
            src={staticFile("brand/aluva-icon.png")}
            style={{
              width: 118,
              height: 118,
              borderRadius: 28,
              boxShadow: "0 18px 42px rgba(20,16,12,0.18)",
            }}
          />
          <div>
            <div
              style={{
                fontFamily: fonts.sans,
                fontWeight: 800,
                fontSize: 108,
                letterSpacing: "-0.04em",
                color: theme.paperInk,
                lineHeight: 0.92,
              }}
            >
              aluva
            </div>
            <div
              style={{
                fontFamily: fonts.mono,
                fontSize: 20,
                fontWeight: 600,
                color: theme.nightBlue,
                letterSpacing: "0.1em",
                marginTop: 10,
              }}
            >
              ZERO-HARDWARE CNS READINESS
            </div>
          </div>
        </div>

        <h2
          style={{
            margin: 0,
            fontFamily: fonts.serif,
            fontWeight: 700,
            fontSize: 52,
            color: theme.paperInk,
            textAlign: "center",
          }}
        >
          Clinical fatigue science in{" "}
          <HighlighterSweep delay={20} duration={16} color={theme.voxYellow}>
            every smartphone.
          </HighlighterSweep>
        </h2>

        <div style={{display: "flex", gap: 20, marginTop: 8}}>
          {[
            "60-SECOND CHECK",
            "ATHLETE & DUTY MODES",
            "100% ON-DEVICE · OFFLINE",
            "FREE",
          ].map((tag, idx) => (
            <PaperCutout
              key={tag}
              delay={26 + idx * 7}
              tiltDeg={idx % 2 === 0 ? -1 : 1}
              tape
              bg={idx === 3 ? theme.slateBg : "#FFFFFF"}
              borderColor={idx === 3 ? theme.slateBg : "rgba(30,26,22,0.18)"}
              style={{padding: "16px 26px"}}
            >
              <div
                style={{
                  fontFamily: fonts.mono,
                  fontWeight: 700,
                  fontSize: 18,
                  color: idx === 3 ? theme.voxYellow : theme.paperInk,
                }}
              >
                {tag}
              </div>
            </PaperCutout>
          ))}
        </div>
      </div>

      <PaperSlideWipe startFrame={0} duration={12} color={theme.slateBg} direction="up" />
    </AbsoluteFill>
  );
};
