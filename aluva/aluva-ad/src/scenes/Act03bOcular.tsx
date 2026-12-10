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
  PaperSlideWipe,
  PresenterCard,
  ResearchPaperCard,
} from "../components/VoxPrimitives";
import {fonts, onTwos, theme} from "../theme";
import type {SceneProps} from "./types";

export const Act03bOcular: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const fTwos = onTwos(frame);

  // Exact Sarvam saaras:v4 timestamps (30 fps):
  //   0..350: "Meanwhile, the front camera tracks eyelid closure (f=76..97), an approach inspired by PERCLOS (f=141..157), ... driver monitoring research (f=219..265), and whether your gaze follows the targets (f=274..338)."
  // 350..465: "Everything runs on device (f=357..396). No video is stored or uploaded (f=403..462)."
  const isPrivacy = frame >= 350;

  // Eye closure wave begins smoothly around f=65 ("eyelid closure"), keeps blinking through PERCLOS
  const blinkWave = Math.sin(
    interpolate(frame, [65, 340], [0, Math.PI * 3.4], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const openness = interpolate(blinkWave, [-1, 1], [0.16, 1.0]);
  const earValue = (0.06 + openness * 0.25).toFixed(2);
  const eyeRy = 8 + openness * 36;

  // Iris actively follows targets right when speaker says "gaze follows the targets" (f=274..340)
  const irisOffsetX = interpolate(frame, [265, 295, 325, 345], [0, -24, 24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <PaperBackdrop mode={isPrivacy ? "dark" : "light"} />

      <Sequence from={136} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx-highlight.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={70} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={348} durationInFrames={18}>
        <Audio src={staticFile("audio/sfx-wipe.wav")} volume={0.5} />
      </Sequence>

      <div style={{position: "absolute", left: 76, top: 112, zIndex: 10}}>
        <PresenterCard
          videoSrc="clips/clip3.mp4"
          tag="04 · OCULAR TELEMETRY"
          subtitle="PERCLOS & On-Device Privacy"
          width={470}
          height={854}
          accentColor={isPrivacy ? theme.band.greenDark : theme.voxYellow}
          mode={isPrivacy ? "dark" : "light"}
          tiltDeg={-0.6}
        />
      </div>

      {!isPrivacy ? (
        <div
          style={{
            position: "absolute",
            left: 604,
            right: 76,
            top: 84,
            bottom: 76,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <ResearchPaperCard
            journal="NHTSA TECHNICAL REPORT · DOT-HS-808-762"
            meta="Dinges, Mallis, Maislin & Powell (1998)"
            title="Evaluation of Techniques for Ocular Measurement as an Index of Fatigue"
            authors="D. F. Dinges, M. M. Mallis, G. Maislin, J. W. Powell — Driver Alertness Research"
            abstractLead="Across validated ocular technologies, slow eyelid closures measured by"
            highlightLine="PERCLOS (percentage of eyelid closure over the pupil, P80 threshold)"
            abstractTail="reliably predicted drowsiness-induced lapses in visual attention."
            cardDelay={10}
            highlightDelay={136}
            tiltDeg={-0.7}
            width={1180}
          />

          <PaperCutout
            delay={66}
            tiltDeg={0.7}
            tornEdge
            bg="#151922"
            borderColor="#2C3344"
            style={{
              padding: "28px 36px",
              width: 1180,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 32,
            }}
          >
            <div style={{display: "flex", alignItems: "center", gap: 32}}>
              <svg width="290" height="140" viewBox="0 0 290 140">
                <path
                  d={`M 25 70 Q 145 ${70 - eyeRy * 1.35} 265 70 Q 145 ${70 + eyeRy * 1.35} 25 70 Z`}
                  fill="#0D1118"
                  stroke={theme.skyBlue}
                  strokeWidth="3"
                />
                <circle
                  cx={145 + irisOffsetX}
                  cy={70}
                  r={Math.min(26, eyeRy * 0.8)}
                  fill={theme.nightBlue}
                  stroke={theme.voxYellow}
                  strokeWidth="2.5"
                />
                {[
                  [25, 70],
                  [100, 70 - eyeRy * 0.9],
                  [190, 70 - eyeRy * 0.9],
                  [265, 70],
                  [190, 70 + eyeRy * 0.9],
                  [100, 70 + eyeRy * 0.9],
                ].map(([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r={4.5} fill={theme.voxYellow} />
                ))}
              </svg>

              <div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 15,
                    color: theme.voxYellow,
                    letterSpacing: "0.08em",
                  }}
                >
                  FRONT CAMERA · 478 LANDMARKS
                </div>
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontWeight: 700,
                    fontSize: 28,
                    color: "#F6F3EE",
                    marginTop: 6,
                  }}
                >
                  Eyelid Closure (PERCLOS) + Gaze Tracking
                </div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 18,
                    color: openness < 0.35 ? theme.band.redDark : theme.band.greenDark,
                    marginTop: 8,
                  }}
                >
                  EAR = {earValue} · {openness < 0.35 ? "P80 CLOSURE DETECTED" : "EYES OPEN · TRACKING"}
                </div>
              </div>
            </div>

            <div
              style={{
                borderLeft: `1px solid ${theme.slateRule}`,
                paddingLeft: 28,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{fontFamily: fonts.mono, fontSize: 14, color: theme.slateMuted}}>
                CORNER TARGETS
              </div>
              <div
                style={{
                  width: 96,
                  height: 64,
                  border: `1.5px dashed ${theme.slateMuted}`,
                  borderRadius: 6,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: frame >= 274 && frame < 312 ? 10 : 70,
                    top: fTwos % 40 < 20 ? 10 : 40,
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: theme.voxYellow,
                  }}
                />
              </div>
            </div>
          </PaperCutout>
        </div>
      ) : (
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
            gap: 32,
          }}
        >
          <div
            style={{
              alignSelf: "flex-start",
              backgroundColor: theme.band.greenTint,
              color: theme.band.greenLight,
              fontFamily: fonts.mono,
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "0.1em",
              padding: "8px 18px",
              borderRadius: 4,
            }}
          >
            PRIVACY BY ARCHITECTURE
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
            Everything runs on-device.{" "}
            <span style={{color: theme.band.greenDark}}>Zero video stored or uploaded.</span>
          </h2>

          <div style={{display: "flex", gap: 20}}>
            {[
              {step: "01", title: "Camera Frame", sub: "Stays strictly in RAM", delay: 356},
              {step: "02", title: "478 Landmarks", sub: "EAR & gaze math only", delay: 378},
              {step: "03", title: "Frame Discarded", sub: "No disk write, no cloud", delay: 404},
            ].map((item, idx) => (
              <PaperCutout
                key={item.step}
                delay={item.delay}
                tiltDeg={idx === 1 ? 0.6 : -0.8}
                bg={theme.slateSurface}
                borderColor={idx === 2 ? theme.band.greenDark : theme.slateRule}
                style={{flex: 1, padding: "26px 24px"}}
              >
                <div style={{fontFamily: fonts.mono, fontSize: 16, color: theme.voxYellow}}>
                  STEP {item.step}
                </div>
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontWeight: 700,
                    fontSize: 26,
                    color: theme.slateInk,
                    marginTop: 8,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 16,
                    color: theme.slateMuted,
                    marginTop: 8,
                  }}
                >
                  {item.sub}
                </div>
              </PaperCutout>
            ))}
          </div>
        </div>
      )}

      <PaperSlideWipe startFrame={346} duration={12} color={theme.paperBg} direction="up" />
    </AbsoluteFill>
  );
};
