import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import {
  ChaiEngraving,
  ChapterPlaque,
  LiveKdsOrderCard,
  NostalgicNoteCard,
  TactileGrainOverlay,
  ThermalReceiptRush,
} from "./components/Stickers";

const { fontFamily: antonFont } = loadAnton("normal", {
  weights: ["400"],
  subsets: ["latin"],
});
const { fontFamily: caveatFont } = loadCaveat("normal", {
  weights: ["700"],
  subsets: ["latin"],
});
const { fontFamily: montserratFont } = loadMontserrat("normal", {
  weights: ["800", "900"],
  subsets: ["latin"],
});

const BG_WHITE = "#FCFCFC";
const SLATE_NAVY = "#0F1B33";
const WARM_AMBER = "#E86F1F";
const INK_NAVY = "#1B253B";

interface PhotoBoxProps {
  src: string;
  width: number;
  height: number;
  scale?: number;
  translateX?: number;
  translateY?: number;
  objectPosition?: string;
  flipX?: boolean;
  filter?: string;
  borderRadius?: number;
  style?: React.CSSProperties;
}

const PhotoBox: React.FC<PhotoBoxProps> = ({
  src,
  width,
  height,
  scale = 1,
  translateX = 0,
  translateY = 0,
  objectPosition = "center center",
  flipX = false,
  filter,
  borderRadius = 0,
  style,
}) => {
  const tx = flipX ? `scaleX(-1) scale(${scale})` : `scale(${scale})`;
  return (
    <div
      style={{
        width,
        height,
        overflow: "hidden",
        borderRadius,
        position: "relative",
        ...style,
      }}
    >
      <Img
        src={staticFile(`photos/${src}`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          transform: `${tx} translate(${translateX}px, ${translateY}px)`,
          filter,
        }}
      />
    </div>
  );
};

const KdsScreenLiveOverlay: React.FC<{ progress: number }> = ({ progress }) => {
  const glareX = interpolate(progress, [0, 1], [-120, 140]);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 2px, transparent 2px, transparent 5px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "-20%",
          bottom: "-20%",
          left: `${glareX}%`,
          width: "35%",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.16), transparent)",
          transform: "skewX(-18deg)",
        }}
      />
    </div>
  );
};

export const LetItRipComposition: React.FC = () => {
  const frame = useCurrentFrame(); // 0..455 at 30fps (15.20s)

  // ACT 1 (Early Days): f=0..26 — Morning Stock Run (p12) -> Looking at KDS (p25)
  const renderScene1 = () => {
    if (frame > 26) return null;
    const isSecondShot = frame >= 9;
    const zoom = isSecondShot
      ? interpolate(frame, [9, 26], [1.0, 1.05])
      : interpolate(frame, [0, 8], [1.0, 1.04]);
    return (
      <AbsoluteFill
        style={{
          backgroundColor: BG_WHITE,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <PhotoBox
          src={isSecondShot ? "p25.jpg" : "p12.jpg"}
          width={800}
          height={540}
          scale={zoom}
          objectPosition={isSecondShot ? "50% 84%" : "50% 58%"}
          filter="contrast(1.06) saturate(1.04)"
        />
      </AbsoluteFill>
    );
  };

  // SCENE 2: f=28..48 — WHO / ORDERED / THIS kinetic slam
  const renderScene2 = () => {
    if (frame < 28 || frame > 48) return null;
    const words: Array<{ text: string; start: number; viewBox: string }> = [
      { text: "WHO", start: 28, viewBox: "0 0 182 108" },
      { text: "ORDERED", start: 32, viewBox: "0 0 322 108" },
      { text: "THIS", start: 35, viewBox: "0 0 178 108" },
    ];

    return (
      <AbsoluteFill
        style={{
          backgroundColor: BG_WHITE,
          padding: "76px 26px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "stretch",
          gap: 22,
        }}
      >
        {words.map(({ text, start, viewBox }) => {
          if (frame < start) return null;
          return (
            <svg
              key={text}
              viewBox={viewBox}
              preserveAspectRatio="none"
              style={{
                width: "100%",
                height: 572,
                display: "block",
                overflow: "visible",
                transform: frame === start ? "scale(1.02)" : "scale(1)",
              }}
            >
              <text
                x="50%"
                y="95"
                textAnchor="middle"
                fill="#0A0A0A"
                fontFamily={antonFont}
                fontSize="102"
                fontWeight="400"
                letterSpacing="-1.5"
              >
                {text}
              </text>
            </svg>
          );
        })}
      </AbsoluteFill>
    );
  };

  // ACT 2 (Flashback Collage): f=49..115
  // KDS Rush -> Real Cup Cutout -> Memory Ticket -> "THOSE DAYS" Plaque -> Night Walk Alley (p21)
  const renderScene3And4 = () => {
    if (frame < 49 || frame > 115) return null;

    const isBigPhoto = frame >= 56 && frame <= 80;
    const showMainPhoto = frame <= 80;
    const showCup = frame >= 64 && frame <= 91;
    const showTicket = frame >= 68 && frame <= 91;
    const showPlaque = frame >= 72 && frame <= 115;
    const plaqueCentered = frame >= 98;
    const showNightWalk = frame >= 104;

    const mainW = isBigPhoto ? 908 : 562;
    const mainH = isBigPhoto ? 1190 : 730;

    return (
      <AbsoluteFill
        style={{
          backgroundColor: BG_WHITE,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Warm night street walk after shift (p21) expanding behind plaque */}
        {showNightWalk && (
          <PhotoBox
            src="p21.jpg"
            width={820}
            height={576}
            scale={interpolate(frame, [104, 115], [1.0, 1.06])}
            objectPosition="50% 62%"
            filter="contrast(1.08) saturate(1.05)"
          />
        )}

        {/* Live KDS Priority Screen (small f=49..55 -> big f=56..80) */}
        {showMainPhoto && (
          <div style={{ position: "relative" }}>
            <PhotoBox
              src="p03.jpg"
              width={mainW}
              height={mainH}
              objectPosition="50% 45%"
              filter="contrast(1.08) saturate(1.1)"
            />
            <KdsScreenLiveOverlay
              progress={interpolate(frame, [49, 80], [0, 1])}
            />
          </div>
        )}

        {/* Top sticker: Real transparent cup cutout */}
        {showCup && (
          <div
            style={{
              position: "absolute",
              top: 66,
              left: "50%",
              transform: `translateX(-50%) rotate(-4deg) scale(${
                frame === 64 ? 1.1 : 1.0
              })`,
              filter: "drop-shadow(0px 18px 24px rgba(0,0,0,0.32))",
            }}
          >
            <Img
              src={staticFile("photos/p11_cutout.png")}
              style={{
                width: 220,
                height: "auto",
                display: "block",
              }}
            />
          </div>
        )}

        {/* Middle sticker: Ticking order memory */}
        {showTicket && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(-50%, -50%) scale(${
                frame === 68 ? 1.08 : 1
              })`,
            }}
          >
            <LiveKdsOrderCard localFrame={frame - 68} />
          </div>
        )}

        {/* Bottom -> Centered sticker: "CHAPTER ONE / THOSE DAYS" */}
        {showPlaque && (
          <div
            style={{
              position: "absolute",
              top: plaqueCentered ? "50%" : frame >= 92 ? "70%" : "83%",
              left: "50%",
              transform: `translate(-50%, -50%) scale(${
                plaqueCentered ? 0.98 : frame === 72 ? 1.08 : 1.0
              })`,
            }}
          >
            <ChapterPlaque />
          </div>
        )}
      </AbsoluteFill>
    );
  };

  // SCENE 5: f=116..133 — Deep Slate Navy Mat + Mirror Fit Before/After Shift (p02)
  const renderScene5 = () => {
    if (frame < 116 || frame > 133) return null;
    const showPhoto = frame >= 120;
    const isShrunk = frame >= 127;

    return (
      <AbsoluteFill
        style={{
          backgroundColor: BG_WHITE,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 994,
            height: 1460,
            backgroundColor: SLATE_NAVY,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <TactileGrainOverlay opacity={0.14} />
          {showPhoto && (
            <PhotoBox
              src="p02.jpg"
              width={isShrunk ? 540 : 880}
              height={isShrunk ? 750 : 1240}
              objectPosition="50% 35%"
              filter="contrast(1.06) saturate(0.95)"
            />
          )}
        </div>
      </AbsoluteFill>
    );
  };

  // SCENE 6: f=135..173 — Kitchen Line Rush (p27) -> Scrolling Receipt Memory
  const renderScene6 = () => {
    if (frame < 135 || frame > 173) return null;

    const showReceiptRush = frame >= 156;
    const zoom = interpolate(frame, [135, 173], [1.02, 1.12]);
    const panX = interpolate(frame, [135, 173], [-12, 14]);

    return (
      <AbsoluteFill
        style={{
          backgroundColor: BG_WHITE,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <PhotoBox
          src="p27.jpg"
          width={1015}
          height={760}
          scale={zoom}
          translateX={panX}
          objectPosition="52% 55%"
          filter={
            showReceiptRush
              ? "contrast(1.2) brightness(0.45) blur(2px)"
              : "contrast(1.16) brightness(0.94)"
          }
        />

        {showReceiptRush && (
          <div style={{ position: "absolute" }}>
            <ThermalReceiptRush
              progress={interpolate(frame, [156, 173], [0, 1])}
            />
          </div>
        )}
      </AbsoluteFill>
    );
  };

  // SCENE 7: f=175..220 — Cafe Glass Reflection (p20) + Street (p16) -> Handwritten Note
  const renderScene7 = () => {
    if (frame < 175 || frame > 220) return null;
    const showCounterBg = frame <= 205;
    const showInsetStreet = frame >= 178 && frame <= 193;
    const showNoteCard = frame >= 194;
    const noteIsolated = frame >= 206;

    return (
      <AbsoluteFill
        style={{
          backgroundColor: BG_WHITE,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {showCounterBg && (
          <PhotoBox
            src="p20.jpg"
            width={972}
            height={1228}
            objectPosition="50% 52%"
            filter="contrast(1.14) brightness(1.08)"
          />
        )}

        {showInsetStreet && (
          <div
            style={{
              position: "absolute",
              boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
              border: "6px solid #141414",
            }}
          >
            <PhotoBox
              src="p16.jpg"
              width={560}
              height={390}
              objectPosition="50% 62%"
              filter="contrast(1.08) saturate(1.12)"
            />
          </div>
        )}

        {showNoteCard && (
          <div
            style={{
              position: "absolute",
              transform: `scale(${noteIsolated ? 1.0 : 1.05})`,
            }}
          >
            <NostalgicNoteCard fontFamily={caveatFont} />
          </div>
        )}
      </AbsoluteFill>
    );
  };

  // SCENE 8: f=221..260 — Warm Amber Split-Screen of the Crew (p04 + p07)
  const renderScene8 = () => {
    if (frame < 221 || frame > 260) return null;
    const showTop = frame >= 225 && frame <= 251;
    const showBottom = frame >= 229 && frame <= 257;

    return (
      <AbsoluteFill
        style={{
          backgroundColor: BG_WHITE,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 930,
            height: 690,
            backgroundColor: WARM_AMBER,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <TactileGrainOverlay opacity={0.14} />
        </div>

        {showTop && (
          <div
            style={{
              position: "absolute",
              top: 498,
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            <PhotoBox
              src="p04.jpg"
              width={780}
              height={430}
              flipX
              scale={interpolate(frame, [225, 251], [1.01, 1.08])}
              objectPosition="50% 45%"
              filter="contrast(1.1) saturate(1.1)"
            />
          </div>
        )}

        {showBottom && (
          <div
            style={{
              position: "absolute",
              top: 990,
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            <PhotoBox
              src="p07.jpg"
              width={780}
              height={435}
              scale={interpolate(frame, [229, 257], [1.0, 1.07])}
              objectPosition="50% 42%"
              filter="contrast(1.08) saturate(1.1)"
            />
          </div>
        )}
      </AbsoluteFill>
    );
  };

  // ACT 3 (The Memories): f=262..351 — Quiet Moment (p26) -> Sepia Big Day (p30) -> Laughing (p29)
  const renderScene9And10 = () => {
    if (frame < 262 || frame > 351) return null;

    if (frame <= 302) {
      const zoom = interpolate(frame, [262, 302], [1.0, 1.08]);
      return (
        <AbsoluteFill
          style={{
            backgroundColor: BG_WHITE,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <PhotoBox
            src="p26.jpg"
            width={550}
            height={420}
            scale={zoom}
            objectPosition="45% 52%"
            filter="contrast(1.08) brightness(1.03)"
          />
        </AbsoluteFill>
      );
    }

    if (frame <= 309) {
      return (
        <AbsoluteFill
          style={{
            backgroundColor: BG_WHITE,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <PhotoBox
            src="p30.jpg"
            width={886}
            height={650}
            scale={1.0}
            objectPosition="50% 54%"
            filter="sepia(0.85) contrast(1.15) brightness(0.95)"
          />
        </AbsoluteFill>
      );
    }

    const zoom = interpolate(frame, [310, 351], [1.0, 1.1]);
    const tilt =
      frame >= 325 ? Math.sin((frame - 325) * 0.45) * 1.2 : 0;

    return (
      <AbsoluteFill
        style={{
          backgroundColor: BG_WHITE,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ transform: `rotate(${tilt}deg)` }}>
          <PhotoBox
            src="p29.jpg"
            width={886}
            height={650}
            scale={zoom}
            objectPosition="50% 38%"
            filter="contrast(1.1) saturate(1.1)"
          />
        </div>
      </AbsoluteFill>
    );
  };

  // SCENE 11 & 12: f=352..390 — Real Shake Cutout -> Scuffed Shift Shoes (p19) -> Giant Receipt (p28)
  const renderScene11And12 = () => {
    if (frame < 352 || frame > 390) return null;

    if (frame <= 364) {
      const stepScale = frame < 357 ? 0.88 : frame < 362 ? 1.04 : 1.18;
      return (
        <AbsoluteFill
          style={{
            backgroundColor: BG_WHITE,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              transform: `scale(${stepScale})`,
              filter: "drop-shadow(0px 22px 26px rgba(0,0,0,0.2))",
            }}
          >
            <Img
              src={staticFile("photos/p17_cutout.png")}
              style={{
                width: 265,
                height: "auto",
                display: "block",
              }}
            />
          </div>
        </AbsoluteFill>
      );
    }

    if (frame <= 372) {
      // Scuffed white sneakers after long shifts on the floor (p19)
      return (
        <AbsoluteFill
          style={{
            backgroundColor: BG_WHITE,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <PhotoBox
            src="p19.jpg"
            width={950}
            height={730}
            scale={1.04}
            objectPosition="50% 55%"
            filter="contrast(1.1) saturate(0.9)"
          />
        </AbsoluteFill>
      );
    }

    const zoom = interpolate(frame, [373, 390], [1.0, 1.08]);
    return (
      <AbsoluteFill
        style={{
          backgroundColor: BG_WHITE,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <PhotoBox
          src="p28.jpg"
          width={950}
          height={730}
          scale={zoom}
          objectPosition="50% 35%"
          filter="contrast(1.08) saturate(1.05)"
        />
      </AbsoluteFill>
    );
  };

  // SCENE 13: f=391..455 — Vintage Kettle Engraving -> Personal "LET IT RIP" Finale
  const renderScene13 = () => {
    if (frame < 391) return null;

    const showEngraving = frame <= 427;
    const engScale =
      frame < 394 ? 0.88 : frame < 408 ? 1.16 : 0.85;

    const showTitle = frame >= 420;
    const titleOpacity =
      frame < 424 ? interpolate(frame, [420, 424], [0, 1]) : 1;
    const titleScale = frame >= 444 ? 1.24 : 0.86;

    return (
      <AbsoluteFill
        style={{
          backgroundColor: BG_WHITE,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {showEngraving && (
          <div style={{ transform: `scale(${engScale})` }}>
            <ChaiEngraving style={{ width: 760, height: 530 }} />
          </div>
        )}

        {showTitle && (
          <div
            style={{
              position: "absolute",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              opacity: titleOpacity,
              transform: `scale(${titleScale})`,
              color: INK_NAVY,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: montserratFont,
                fontWeight: 800,
                fontSize: 28,
                letterSpacing: 13,
                lineHeight: 1,
                marginBottom: 8,
                color: WARM_AMBER,
                textShadow: showEngraving
                  ? "0 2px 12px rgba(255,255,255,0.9)"
                  : "none",
              }}
            >
              PERMANENTLY
            </div>
            <div
              style={{
                fontFamily: montserratFont,
                fontWeight: 900,
                fontSize: 98,
                letterSpacing: -2,
                lineHeight: 0.94,
                textShadow: showEngraving
                  ? "0 4px 18px rgba(255,255,255,0.9)"
                  : "none",
              }}
            >
              CLOCKED OUT
            </div>
          </div>
        )}
      </AbsoluteFill>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: BG_WHITE }}>
      <Audio src={staticFile("audio.mp3")} />
      {renderScene1()}
      {renderScene2()}
      {renderScene3And4()}
      {renderScene5()}
      {renderScene6()}
      {renderScene7()}
      {renderScene8()}
      {renderScene9And10()}
      {renderScene11And12()}
      {renderScene13()}
    </AbsoluteFill>
  );
};
