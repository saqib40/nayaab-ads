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
  ChaayosSignPlaque,
  ChaiEngraving,
  HandwrittenNoteCard,
  KdsTicketSticker,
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
const BG_NAVY = "#0B1334";
const BG_ORANGE = "#F76D00";
const INK_NAVY = "#1D2B42";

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

export const LetItRipComposition: React.FC = () => {
  const frame = useCurrentFrame(); // 0..455 at 30fps (15.20s)

  // Scene 1: f=0..26 (Opening kitchen action cuts)
  const renderScene1 = () => {
    if (frame > 26) return null;
    const isSecondShot = frame >= 9;
    const zoom = isSecondShot
      ? interpolate(frame, [9, 26], [1.0, 1.07])
      : interpolate(frame, [0, 8], [1.0, 1.03]);
    return (
      <AbsoluteFill
        style={{
          backgroundColor: BG_WHITE,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <PhotoBox
          src={isSecondShot ? "p12.jpg" : "p25.jpg"}
          width={800}
          height={540}
          scale={zoom}
          objectPosition={isSecondShot ? "50% 58%" : "50% 84%"}
          filter="contrast(1.06) saturate(1.05)"
        />
      </AbsoluteFill>
    );
  };

  // Frame 27, 134, 174, 261: 1-frame pure white flashes
  // Scene 2: f=28..48 (EVERY / SECOND / COUNTS kinetic slam)
  const renderScene2 = () => {
    if (frame < 28 || frame > 48) return null;
    const words: Array<{ text: string; start: number; viewBox: string }> = [
      { text: "EVERY", start: 28, viewBox: "0 0 218 108" },
      { text: "SECOND", start: 32, viewBox: "0 0 278 108" },
      { text: "COUNTS", start: 35, viewBox: "0 0 288 108" },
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

  // Scene 3 & 4: f=49..115 (Snap expand + 3 pop-in stickers + deconstruct + cafe reveal)
  const renderScene3And4 = () => {
    if (frame < 49 || frame > 115) return null;

    const isBigPhoto = frame >= 56 && frame <= 80;
    const showMainPhoto = frame <= 80;
    const showCup = frame >= 64 && frame <= 91;
    const showTicket = frame >= 68 && frame <= 91;
    const showPlaque = frame >= 72 && frame <= 115;
    const plaqueCentered = frame >= 98;
    const showStorefront = frame >= 104;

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
        {/* Storefront photo expanding behind centered plaque at f=104..115 */}
        {showStorefront && (
          <PhotoBox
            src="p13.jpg"
            width={820}
            height={576}
            scale={interpolate(frame, [104, 115], [1.0, 1.05])}
            objectPosition="50% 40%"
            filter="contrast(1.06)"
          />
        )}

        {/* KDS Priority Screen photo (small f=49..55 -> big f=56..80) */}
        {showMainPhoto && (
          <PhotoBox
            src="p03.jpg"
            width={mainW}
            height={mainH}
            objectPosition="50% 45%"
            filter="contrast(1.08) saturate(1.08)"
          />
        )}

        {/* Top sticker: Real Strawberry Shake photo badge (no painted bottle) */}
        {showCup && (
          <div
            style={{
              position: "absolute",
              top: 86,
              left: "50%",
              transform: `translateX(-50%) rotate(-3deg) scale(${
                frame === 64 ? 1.08 : 1
              })`,
              boxShadow: "0 14px 30px rgba(0,0,0,0.3)",
              border: "8px solid #FFFFFF",
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <PhotoBox
              src="p17.jpg"
              width={235}
              height={295}
              objectPosition="45% 42%"
              scale={1.08}
            />
          </div>
        )}

        {/* Middle sticker: KDS Order Ticket */}
        {showTicket && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(-50%, -50%) scale(${frame === 68 ? 1.08 : 1})`,
            }}
          >
            <KdsTicketSticker />
          </div>
        )}

        {/* Bottom -> Centered sticker: The Original Chaayos Plaque */}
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
            <ChaayosSignPlaque />
          </div>
        )}
      </AbsoluteFill>
    );
  };

  // Scene 5: f=116..133 (Deep Navy Mat Double Shrink)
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
            backgroundColor: BG_NAVY,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {showPhoto && (
            <PhotoBox
              src="p02.jpg"
              width={isShrunk ? 540 : 880}
              height={isShrunk ? 750 : 1240}
              objectPosition="50% 35%"
              filter="contrast(1.06)"
            />
          )}
        </div>
      </AbsoluteFill>
    );
  };

  // Scene 6: f=135..173 (Wide moody prep detail strip with subtle continuous motion)
  const renderScene6 = () => {
    if (frame < 135 || frame > 173) return null;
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
          filter="contrast(1.18) brightness(0.92)"
        />
      </AbsoluteFill>
    );
  };

  // Scene 7: f=175..220 (Prep counter -> inset KDS -> inset Note -> Isolated Note)
  const renderScene7 = () => {
    if (frame < 175 || frame > 220) return null;
    const showCounterBg = frame <= 205;
    const showInsetKds = frame >= 178 && frame <= 193;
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

        {showInsetKds && (
          <div
            style={{
              position: "absolute",
              boxShadow: "0 18px 40px rgba(0,0,0,0.4)",
              border: "6px solid #141414",
            }}
          >
            <PhotoBox
              src="p16.jpg"
              width={560}
              height={390}
              objectPosition="50% 62%"
              filter="contrast(1.08) saturate(1.1)"
            />
          </div>
        )}

        {showNoteCard && (
          <div
            style={{
              position: "absolute",
              transform: `scale(${noteIsolated ? 1.0 : 1.06})`,
            }}
          >
            <HandwrittenNoteCard fontFamily={caveatFont} />
          </div>
        )}
      </AbsoluteFill>
    );
  };

  // Scene 8: f=221..260 (Vibrant Orange #F76D00 Split Screen)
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
        {/* Solid vibrant orange backing card */}
        <div
          style={{
            width: 930,
            height: 690,
            backgroundColor: BG_ORANGE,
            position: "relative",
          }}
        />

        {/* Top panel (slightly overhanging top of orange card, orange borders left/right) */}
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
              src="p27.jpg"
              width={780}
              height={430}
              scale={interpolate(frame, [225, 251], [1.02, 1.09])}
              objectPosition="50% 42%"
              filter="contrast(1.1) saturate(1.1)"
            />
          </div>
        )}

        {/* Bottom panel */}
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
              src="p04.jpg"
              width={780}
              height={435}
              flipX
              scale={interpolate(frame, [229, 257], [1.0, 1.07])}
              objectPosition="50% 52%"
              filter="contrast(1.08) saturate(1.1)"
            />
          </div>
        )}
      </AbsoluteFill>
    );
  };

  // Scene 9 & 10: f=262..351 (Small moody portrait -> Sepia Big Day duo -> Victory shot)
  const renderScene9And10 = () => {
    if (frame < 262 || frame > 351) return null;

    if (frame <= 302) {
      // Small moody portrait centered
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
      // Sepia / warm monochrome duo holding "Big Day SALE" sign (p30)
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

    // f=310..351: High-energy kitchen celebration (p29) with beat-synced zoom punch
    const zoom = interpolate(frame, [310, 351], [1.0, 1.1]);
    const tilt =
      frame >= 325
        ? Math.sin((frame - 325) * 0.45) * 1.2
        : 0;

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

  // Scene 11 & 12: f=352..390 (Real Chaayos cup photo scale-up -> KDS ticket -> Giant receipt roll)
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
              boxShadow: "0 18px 34px rgba(0,0,0,0.18)",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <PhotoBox
              src="p11.jpg"
              width={290}
              height={365}
              objectPosition="50% 50%"
              scale={1.15}
              filter="contrast(1.08) saturate(1.08)"
            />
          </div>
        </AbsoluteFill>
      );
    }

    if (frame <= 372) {
      // KDS Screen showing "Strawberry Shake 1" at top
      return (
        <AbsoluteFill
          style={{
            backgroundColor: BG_WHITE,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <PhotoBox
            src="p24.jpg"
            width={950}
            height={730}
            scale={1.06}
            objectPosition="52% 28%"
            filter="contrast(1.12)"
          />
        </AbsoluteFill>
      );
    }

    // f=373..390: Holding up the giant receipt roll in kitchen (p28)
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

  // Scene 13: f=391..455 (Engraved Chai Kettle & Kulhad + Title Lockup Finale)
  const renderScene13 = () => {
    if (frame < 391) return null;

    const showEngraving = frame <= 427;
    const engScale =
      frame < 394 ? 0.88 : frame < 408 ? 1.16 : 0.85;

    const showTitle = frame >= 420;
    const titleOpacity =
      frame < 424
        ? interpolate(frame, [420, 424], [0, 1])
        : 1;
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
                fontSize: 40,
                letterSpacing: 12,
                lineHeight: 1,
                marginBottom: 4,
              }}
            >
              THE
            </div>
            <div
              style={{
                fontFamily: montserratFont,
                fontWeight: 900,
                fontSize: 122,
                letterSpacing: -2,
                lineHeight: 0.92,
                textShadow: showEngraving
                  ? "0 4px 18px rgba(255,255,255,0.9)"
                  : "none",
              }}
            >
              CHAAYOS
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
