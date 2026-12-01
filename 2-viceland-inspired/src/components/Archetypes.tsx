import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { vicelandTheme } from "../theme";
import { FootageClip } from "./FootageClip";

const { paper, ink, white, black, nayaabOrange } = vicelandTheme.colors;

export interface ClipSegment {
  src: string;
  from: number;
  duration: number;
}

const MediaBox: React.FC<{
  src: string;
  style?: React.CSSProperties;
}> = ({ src, style }) => {
  if (src.toLowerCase().endsWith(".mp4")) {
    return <OffthreadVideo src={staticFile(src)} muted style={style} />;
  }
  return <Img src={staticFile(src)} style={style} />;
};

/* ─── 1. Opening Push-Apart & Collapse (01_intro_viceland.jpg) ─── */
interface IntroPushApartWordmarkProps {
  segments: ClipSegment[];
}

export const IntroPushApartWordmark: React.FC<IntroPushApartWordmarkProps> = ({
  segments,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const wordSize = isPortrait ? width * 0.14 : width * 0.115;

  // 0..34: Together centered ("NAYAAB")
  // 34..92: Push apart ("NAY" <- -> "AAB")
  // 92..134: Collapse & peel letters away like "VICE LAND -> LANICE -> LANCE -> LACE -> LAE -> L"
  const maxGap = isPortrait ? width * 0.24 : width * 0.28;
  const gap = interpolate(frame, [34, 92], [0, maxGap], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let leftText = "NAY";
  let rightText = "AAB";
  if (frame >= 94 && frame < 102) {
    leftText = "AY";
    rightText = "AA";
  } else if (frame >= 102 && frame < 110) {
    leftText = "Y";
    rightText = "A";
  } else if (frame >= 110 && frame < 120) {
    leftText = "";
    rightText = "A";
  } else if (frame >= 120) {
    leftText = "";
    rightText = "";
  }

  return (
    <AbsoluteFill>
      {segments.map((seg, i) => (
        <Sequence key={i} from={seg.from} durationInFrames={seg.duration}>
          <FootageClip src={seg.src} scrimOpacity={0.26} />
        </Sequence>
      ))}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: vicelandTheme.fonts.wordmark,
            fontSize: wordSize,
            color: white,
            letterSpacing: "-0.04em",
            lineHeight: 0.92,
          }}
        >
          <span style={{ transform: `translateX(${-gap}px)` }}>{leftText}</span>
          <span style={{ transform: `translateX(${gap}px)` }}>{rightText}</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ─── 2. Binary Character-Grid Wall (hiphop_step.jpg) ─── */
export const CharGridWall: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const rows = isPortrait ? 13 : 9;
  const tick = Math.floor(frame / 2);
  const chars = text.split("");

  // 0..28 builds up -> 28..92 solid hold (2.7s!) -> 92..120 breaks apart
  const density =
    frame < 28
      ? interpolate(frame, [0, 28], [0.22, 1.0])
      : frame > 92
        ? interpolate(frame, [92, 118], [1.0, 0.25], {
            extrapolateRight: "clamp",
          })
        : 1.0;

  const fontSize = isPortrait ? width * 0.048 : width * 0.048;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: paper,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "64px 28px" : "32px 44px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          height: isPortrait ? "80%" : "86%",
          width: "100%",
        }}
      >
        {Array.from({ length: rows }).map((_, rIdx) => {
          const centerDist =
            Math.abs(rIdx - (rows - 1) / 2) / ((rows - 1) / 2);
          const rowBias = (1 - centerDist) * 0.28;

          return (
            <div
              key={rIdx}
              style={{
                display: "flex",
                justifyContent: "center",
                fontFamily: vicelandTheme.fonts.display,
                fontSize,
                fontWeight: 900,
                color: ink,
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                whiteSpace: "nowrap",
              }}
            >
              {chars.map((ch, cIdx) => {
                if (ch === " ") {
                  return (
                    <span
                      key={cIdx}
                      style={{ display: "inline-block", width: "0.34em" }}
                    >
                      {" "}
                    </span>
                  );
                }
                const hash =
                  Math.abs(
                    Math.sin((rIdx + 1) * 19.31 + (cIdx + 1) * 7.13 + tick * 2.7)
                  ) % 1;
                const isSolidPhase = frame >= 28 && frame <= 92;
                const visible = isSolidPhase || hash < density + rowBias;
                return (
                  <span
                    key={cIdx}
                    style={{
                      display: "inline-block",
                      width: "0.66em",
                      textAlign: "center",
                      opacity: visible ? 1 : 0,
                    }}
                  >
                    {ch}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ─── 3. Column-First Schedule Card (02_noisey_smokebombs.jpg) ─── */
interface ColumnScheduleCardProps {
  line1: string;
  line2: string;
  line3: string;
  timeText: string;
  dayIndex: number; // 0 = S, 1 = M, 2 = T...
  image: string;
}

export const ColumnScheduleCard: React.FC<ColumnScheduleCardProps> = ({
  line1,
  line2,
  line3,
  timeText,
  dayIndex,
  image,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const days = ["S", "M", "T", "W", "T", "F", "S"];

  // Exact stepped build from 02_noisey_smokebombs.jpg:
  // f 0..4: S M T -> f 4..8: S M T W T F -> f 8+: all 7 days
  // f 12+: Title snaps on left -> f 18+: photo inset snaps on -> f 24+: time snaps beside day
  const visibleDays = frame < 4 ? 3 : frame < 8 ? 6 : 7;
  const showTitle = frame >= 12;
  const showImage = frame >= 18;
  const showTime = frame >= 24;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: paper,
        padding: isPortrait ? "100px 56px" : "74px 120px",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: isPortrait ? 52 : 50,
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isPortrait ? 38 : 34,
          }}
        >
          <div
            style={{
              fontFamily: vicelandTheme.fonts.display,
              fontSize: isPortrait ? 68 : 74,
              fontWeight: 900,
              color: ink,
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
              opacity: showTitle ? 1 : 0,
            }}
          >
            <div>{line1}</div>
            <div>{line2}</div>
            <div style={{ color: nayaabOrange }}>{line3}</div>
          </div>

          <div
            style={{
              width: isPortrait ? 460 : 440,
              height: isPortrait ? 310 : 290,
              overflow: "hidden",
              opacity: showImage ? 1 : 0,
            }}
          >
            <MediaBox
              src={image}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isPortrait ? 12 : 10,
            fontFamily: vicelandTheme.fonts.display,
            fontSize: isPortrait ? 52 : 52,
            fontWeight: 900,
            color: ink,
            lineHeight: 1.05,
          }}
        >
          {days.map((d, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                opacity: i < visibleDays ? 1 : 0,
              }}
            >
              <span>{d}</span>
              {i === dayIndex && (
                <span
                  style={{
                    opacity: showTime ? 1 : 0,
                    fontSize: isPortrait ? 44 : 44,
                  }}
                >
                  {timeText}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          fontFamily: vicelandTheme.fonts.wordmark,
          fontSize: 22,
          color: ink,
          opacity: showTime ? 1 : 0,
        }}
      >
        NAYAAB
      </div>
    </AbsoluteFill>
  );
};

/* ─── 4. Bottom-Up Stacking & Un-Stacking Over Rapid Cuts (04_delicious_piru.jpg TONIGHT) ─── */
export const BottomUpTonightStack: React.FC<{
  text: string;
  clips: string[];
}> = ({ text, clips }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const stepFrames = 7;

  // Builds bottom-up: 1 row at bottom -> 2 -> 4 -> 5 -> un-stacks down to top 3
  let activeMask = [false, false, false, false, true];
  if (frame >= 6 && frame < 12) activeMask = [false, false, false, true, true];
  else if (frame >= 12 && frame < 18) activeMask = [false, true, true, true, true];
  else if (frame >= 18 && frame < 27) activeMask = [true, true, true, true, true];
  else if (frame >= 27) activeMask = [true, true, true, false, false];

  const fontSize = isPortrait ? width * 0.145 : width * 0.105;

  const segs: ClipSegment[] = [];
  for (let f = 0, idx = 0; f < 36; f += stepFrames, idx++) {
    segs.push({
      src: clips[idx % clips.length],
      from: f,
      duration: Math.min(stepFrames, 36 - f),
    });
  }

  return (
    <AbsoluteFill>
      {segs.map((seg, i) => (
        <Sequence key={i} from={seg.from} durationInFrames={seg.duration}>
          <FootageClip src={seg.src} scrimOpacity={0.28} />
        </Sequence>
      ))}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: isPortrait ? "140px 28px" : "44px 56px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            height: isPortrait ? "72%" : "86%",
            width: "100%",
          }}
        >
          {activeMask.map((vis, i) => (
            <div
              key={i}
              style={{
                fontFamily: vicelandTheme.fonts.wordmark,
                fontSize,
                color: white,
                lineHeight: 0.9,
                letterSpacing: "-0.03em",
                opacity: vis ? 1 : 0,
              }}
            >
              {text}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ─── 5. Word-by-Word Accumulation + Mid-Sentence Inversion (03_thomas_tonight.jpg) ─── */
interface WordByWordNarrativeProps {
  headerWord: string;
  rows: string[][];
  image: string;
  invertToPaperFrame: number;
  framesPerWord?: number;
}

export const WordByWordNarrative: React.FC<WordByWordNarrativeProps> = ({
  headerWord,
  rows,
  image,
  invertToPaperFrame,
  framesPerWord = 5,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const onPaper = frame >= invertToPaperFrame;
  const visibleWords = Math.floor(frame / framesPerWord);

  const fontSize = isPortrait ? width * 0.056 : width * 0.048;
  let runningCount = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: onPaper ? paper : black }}>
      {!onPaper && <FootageClip src={image} scrimOpacity={0.32} />}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          padding: isPortrait ? "120px 52px" : "70px 110px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: isPortrait ? 24 : 16 }}>
          {/* Wide-tracked header name (e.g. R A H U L) */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              fontFamily: vicelandTheme.fonts.display,
              fontSize: fontSize * 1.15,
              fontWeight: 900,
              color: onPaper ? ink : white,
              lineHeight: 1.0,
            }}
          >
            {headerWord.split("").map((ch, i) => (
              <span key={i}>{ch}</span>
            ))}
          </div>

          {rows.map((words, rIdx) => (
            <div
              key={rIdx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                fontFamily: vicelandTheme.fonts.display,
                fontSize,
                fontWeight: 900,
                color: onPaper ? ink : white,
                lineHeight: 1.05,
              }}
            >
              {words.map((word, wIdx) => {
                const idx = runningCount++;
                return (
                  <span
                    key={wIdx}
                    style={{ opacity: idx < visibleWords ? 1 : 0 }}
                  >
                    {word}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ─── 6. Line-by-Line Over Footage (03_thomas_tonight.jpg NOISEY: BOMPTON) ─── */
export const LineAccumulationOverFootage: React.FC<{
  lines: string[];
  image: string;
}> = ({ lines, image }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const visibleLines = Math.floor(frame / 7) + 1;

  return (
    <AbsoluteFill>
      <FootageClip src={image} scrimOpacity={0.35} />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: isPortrait ? "flex-start" : "center",
          padding: isPortrait ? "0 64px" : "0 120px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: vicelandTheme.fonts.display,
            fontSize: isPortrait ? 64 : 74,
            fontWeight: 900,
            color: white,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            paddingLeft: isPortrait ? 0 : 120,
          }}
        >
          {lines.map((line, i) => (
            <div key={i} style={{ opacity: i < visibleLines ? 1 : 0 }}>
              {line}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ─── 7. Clean Centered Event Card (CUBBON PARK) ─── */
export const OverlappingPhotoCard: React.FC<{
  line1: string;
  line2: string;
  overlap1: string;
  overlap2: string;
  image: string;
}> = ({ line1, line2, overlap1, overlap2, image }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  const showDayTime = frame >= 12;
  const showStamp = frame >= 24;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: paper,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "80px 48px" : "56px 80px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: isPortrait ? 28 : 24,
        }}
      >
        <div
          style={{
            fontFamily: vicelandTheme.fonts.display,
            fontSize: isPortrait ? 64 : 74,
            fontWeight: 900,
            color: ink,
            lineHeight: 0.98,
            letterSpacing: "-0.03em",
          }}
        >
          <div>{line1}</div>
          <div>{line2}</div>
        </div>

        <div
          style={{
            width: isPortrait ? 480 : 480,
            height: isPortrait ? 390 : 360,
            overflow: "hidden",
          }}
        >
          <MediaBox
            src={image}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            fontFamily: vicelandTheme.fonts.display,
            fontSize: isPortrait ? 46 : 50,
            fontWeight: 900,
            lineHeight: 1.0,
            opacity: showDayTime ? 1 : 0,
          }}
        >
          <span style={{ color: ink }}>{overlap1}</span>
          <span
            style={{
              backgroundColor: nayaabOrange,
              color: ink,
              padding: "6px 18px",
            }}
          >
            {overlap2}
          </span>
        </div>

        <div
          style={{
            fontFamily: vicelandTheme.fonts.wordmark,
            fontSize: 18,
            color: ink,
            opacity: showStamp ? 1 : 0,
          }}
        >
          NAYAAB
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── 8. Scatter-to-2x2 Snap (04_delicious_piru.jpg N E X T) ─── */
export const ScatterToGridSnap: React.FC<{
  letters: [string, string, string, string];
  image: string;
}> = ({ letters, image }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  // f 0..16: scattered wide over footage
  // f 16..34: snapped to 2x2 over footage
  // f 34+: hard-cut to #EDF1EC paper holding 2x2 lock
  const isSnapped = frame >= 16;
  const onPaper = frame >= 34;
  const fontSize = isPortrait ? width * 0.14 : width * 0.085;

  const scatteredPos = [
    { left: "22%", top: "24%" },
    { left: "78%", top: "36%" },
    { left: "26%", top: "74%" },
    { left: "62%", top: "82%" },
  ];

  const dx = isPortrait ? 84 : 76;
  const dy = isPortrait ? 88 : 80;
  const gridOffsets = [
    { x: -dx, y: -dy },
    { x: dx, y: -dy },
    { x: -dx, y: dy },
    { x: dx, y: dy },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: onPaper ? paper : black }}>
      {!onPaper && <FootageClip src={image} scrimOpacity={0.28} />}
      {letters.map((ch, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: isSnapped ? "50%" : scatteredPos[i].left,
            top: isSnapped ? "50%" : scatteredPos[i].top,
            transform: isSnapped
              ? `translate(calc(-50% + ${gridOffsets[i].x}px), calc(-50% + ${gridOffsets[i].y}px))`
              : "translate(-50%, -50%)",
            fontFamily: vicelandTheme.fonts.wordmark,
            fontSize,
            color: onPaper ? ink : white,
          }}
        >
          {ch}
        </div>
      ))}
    </AbsoluteFill>
  );
};

/* ─── 9. Diagonal Sine-Wave Ribbon (06_weed_noisey.jpg W A V E S) ─── */
export const DiagonalWaveRibbon: React.FC<{
  word: string;
  image: string;
  paperSwitchFrame?: number;
}> = ({ word, image, paperSwitchFrame = 22 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const onPaper = frame >= paperSwitchFrame;

  // Repeating word wave across horizontal screen shifting in 3-frame steps
  const phase = Math.floor(frame / 3) * 0.55;
  const letters = `${word}${word}${word}${word}`.split("");
  const count = isPortrait ? 10 : 14;
  const fontSize = isPortrait ? width * 0.088 : width * 0.056;

  return (
    <AbsoluteFill style={{ backgroundColor: onPaper ? paper : black }}>
      {!onPaper && (
        <FootageClip src={image} scrimOpacity={0.26} objectPosition="50% 25%" />
      )}
      {letters.slice(0, count).map((ch, i) => {
        const xPct = (i / (count - 1)) * 92 + 4;
        const yPct = 50 + Math.sin(i * 1.15 - phase) * (isPortrait ? 14 : 18);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${xPct}%`,
              top: `${yPct}%`,
              transform: "translate(-50%, -50%)",
              fontFamily: vicelandTheme.fonts.wordmark,
              fontSize,
              color: onPaper ? ink : white,
            }}
          >
            {ch}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ─── 10. Wide-Split Word Over Subject (05_goes_waves.jpg G O   E   S) ─── */
export const SplitOverSubject: React.FC<{
  leftLetters: string[];
  rightLetters: string[];
  image: string;
}> = ({ leftLetters, rightLetters, image }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const fontSize = isPortrait ? width * 0.095 : width * 0.068;

  const showRight = frame >= 8;

  return (
    <AbsoluteFill>
      <FootageClip
        src={image}
        objectPosition="50% 22%"
        zoomFrom={1.03}
        zoomTo={1.08}
        scrimOpacity={0.22}
      />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: isPortrait ? "0 44px" : "0 140px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            fontFamily: vicelandTheme.fonts.wordmark,
            fontSize,
            color: white,
          }}
        >
          <div style={{ display: "flex", gap: isPortrait ? 32 : 56 }}>
            {leftLetters.map((ch, i) => (
              <span key={i}>{ch}</span>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              gap: isPortrait ? 32 : 56,
              opacity: showRight ? 1 : 0,
            }}
          >
            {rightLetters.map((ch, i) => (
              <span key={i}>{ch}</span>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ─── 11. Accumulation Matrix (07_all_nownext.jpg ALL ALL ALL) ─── */
export const AccumulationMatrix: React.FC<{
  word: string;
  image: string;
}> = ({ word, image }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  // f 0..18: compact 2x2 centered on paper
  // f 18..42: full screen dense grid on paper
  // f 42..72: white over live sports footage!
  const isFullGrid = frame >= 18;
  const onFootage = frame >= 42;

  const rows = !isFullGrid ? 2 : isPortrait ? 9 : 5;
  const cols = !isFullGrid ? 2 : isPortrait ? 3 : 4;
  const fontSize = isPortrait ? width * 0.068 : width * 0.048;

  return (
    <AbsoluteFill style={{ backgroundColor: onFootage ? black : paper }}>
      {onFootage && (
        <Sequence from={42} durationInFrames={30}>
          <FootageClip src={image} scrimOpacity={0.26} />
        </Sequence>
      )}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: isFullGrid
            ? isPortrait
              ? "70px 24px"
              : "36px 40px"
            : "0",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: isFullGrid ? "space-between" : "center",
            gap: isFullGrid ? 0 : 12,
            width: isFullGrid ? "100%" : "auto",
            height: isFullGrid ? "86%" : "auto",
          }}
        >
          {Array.from({ length: rows }).map((_, r) => (
            <div
              key={r}
              style={{
                display: "flex",
                justifyContent: isFullGrid ? "space-between" : "center",
                gap: isFullGrid ? 0 : 32,
                fontFamily: vicelandTheme.fonts.wordmark,
                fontSize,
                color: onFootage ? white : ink,
                lineHeight: 0.95,
              }}
            >
              {Array.from({ length: cols }).map((__, c) => (
                <span key={c}>{word}</span>
              ))}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ─── 12. Diagonal Triangle Dissolution (06_weed_noisey.jpg WEEDIQUETTE) ─── */
export const DiagonalCarveDissolution: React.FC<{
  text: string;
  image: string;
}> = ({ text, image }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const rows = isPortrait ? 11 : 8;
  const chars = text.split("");
  const fontSize = isPortrait ? width * 0.047 : width * 0.048;

  // f 0..24: solid full block
  // f 24..56: carves diagonally from bottom-left up to top-right, leaving ONLY row 0!
  const carveProgress = interpolate(frame, [24, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <FootageClip src={image} scrimOpacity={0.28} />
      <AbsoluteFill
        style={{
          justifyContent: "flex-start",
          padding: isPortrait ? "140px 28px" : "60px 48px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: isPortrait ? "72%" : "82%",
            width: "100%",
          }}
        >
          {Array.from({ length: rows }).map((_, r) => (
            <div
              key={r}
              style={{
                display: "flex",
                justifyContent: "center",
                fontFamily: vicelandTheme.fonts.display,
                fontSize,
                fontWeight: 900,
                color: white,
                lineHeight: 0.95,
                whiteSpace: "nowrap",
              }}
            >
              {chars.map((ch, c) => {
                if (ch === " ") {
                  return (
                    <span
                      key={c}
                      style={{ display: "inline-block", width: "0.34em" }}
                    >
                      {" "}
                    </span>
                  );
                }
                // Row 0 stays solid at the end (just like WEEDIQUETTE MONDAY 8P)
                const threshold =
                  r === 0
                    ? 2.0
                    : (rows - 1 - r) / rows * 0.72 +
                      (c / chars.length) * 0.28;
                const visible = carveProgress <= threshold;
                return (
                  <span
                    key={c}
                    style={{
                      display: "inline-block",
                      width: "0.66em",
                      textAlign: "center",
                      opacity: visible ? 1 : 0,
                    }}
                  >
                    {ch}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ─── 13. Single-Word Flash ─── */
export const SingleWordFlash: React.FC<{
  text: string;
  image?: string;
}> = ({ text, image }) => {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const fontSize =
    text.length > 9
      ? isPortrait
        ? width * 0.095
        : width * 0.082
      : isPortrait
        ? width * 0.14
        : width * 0.11;

  return (
    <AbsoluteFill style={{ backgroundColor: image ? black : paper }}>
      {image && <FootageClip src={image} scrimOpacity={0.26} />}
      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center", padding: "0 48px" }}
      >
        <div
          style={{
            fontFamily: vicelandTheme.fonts.wordmark,
            fontSize,
            color: image ? white : ink,
            textAlign: "center",
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
          }}
        >
          {text}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ─── 14. Encyclopedia Split Card (PIRU / NOISEY) ─── */
export const EncyclopediaCard: React.FC<{
  heading: string;
  body: string;
}> = ({ heading, body }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const showBody = frame >= 8;
  const showStamp = frame >= 20;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: paper,
        padding: isPortrait ? "108px 64px" : "80px 110px",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: isPortrait ? 52 : 80,
          height: isPortrait ? "auto" : "78%",
        }}
      >
        <div
          style={{
            fontFamily: vicelandTheme.fonts.wordmark,
            fontSize: isPortrait ? 102 : 110,
            color: ink,
            lineHeight: 0.92,
            letterSpacing: "-0.04em",
            flex: isPortrait ? undefined : "0 0 38%",
          }}
        >
          {heading}
        </div>

        <div
          style={{
            fontFamily: vicelandTheme.fonts.body,
            fontSize: isPortrait ? 45 : 44,
            fontWeight: 700,
            color: ink,
            lineHeight: 1.22,
            letterSpacing: "-0.02em",
            flex: isPortrait ? undefined : 1,
            opacity: showBody ? 1 : 0,
          }}
        >
          {body}
        </div>
      </div>

      <div
        style={{
          fontFamily: vicelandTheme.fonts.wordmark,
          fontSize: 28,
          color: ink,
          opacity: showStamp ? 1 : 0,
        }}
      >
        NAYAAB
      </div>
    </AbsoluteFill>
  );
};

/* ─── 15. Trust Cards (BALLS DEEP stepped style + ACCOUNT PAUSED) ─── */
export const TrustCard: React.FC<{ mode: "vouched" | "paused" }> = ({
  mode,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  if (mode === "vouched") {
    // Stepped like BALLS DEEP MONDAY 9:00A (waves_step.jpg)
    const showLine1 = frame >= 4;
    const showLine2 = frame >= 10;
    const showStamp = frame >= 18;

    return (
      <AbsoluteFill
        style={{
          backgroundColor: paper,
          justifyContent: "center",
          alignItems: "center",
          padding: isPortrait ? "80px 56px" : "60px 90px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 26,
          }}
        >
          <div
            style={{
              backgroundColor: nayaabOrange,
              color: ink,
              fontFamily: vicelandTheme.fonts.wordmark,
              fontSize: isPortrait ? 60 : 68,
              padding: "12px 32px",
              opacity: showLine1 ? 1 : 0,
            }}
          >
            100% VOUCHED
          </div>

          <div
            style={{
              width: isPortrait ? 400 : 380,
              height: isPortrait ? 400 : 380,
              overflow: "hidden",
            }}
          >
            <Img
              src={staticFile("images/tej.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 25%",
              }}
            />
          </div>

          <div
            style={{
              fontFamily: vicelandTheme.fonts.display,
              fontSize: isPortrait ? 48 : 50,
              fontWeight: 900,
              color: ink,
              opacity: showLine2 ? 1 : 0,
            }}
          >
            ACTUALLY SHOWED UP.
          </div>

          <div
            style={{
              fontFamily: vicelandTheme.fonts.wordmark,
              fontSize: 18,
              color: ink,
              opacity: showStamp ? 1 : 0,
            }}
          >
            NAYAAB
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const showCaption = frame >= 12;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: ink,
        justifyContent: "center",
        alignItems: "center",
        padding: isPortrait ? "80px 56px" : "60px 90px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 32,
          maxWidth: 1120,
        }}
      >
        <div
          style={{
            border: `4px solid ${paper}`,
            color: paper,
            fontFamily: vicelandTheme.fonts.wordmark,
            fontSize: isPortrait ? 56 : 64,
            padding: "14px 34px",
          }}
        >
          ACCOUNT PAUSED
        </div>

        <div
          style={{
            fontFamily: vicelandTheme.fonts.display,
            fontSize: isPortrait ? 46 : 48,
            fontWeight: 900,
            color: paper,
            lineHeight: 1.14,
            opacity: showCaption ? 1 : 0,
          }}
        >
          SAID &ldquo;ON THE WAY&rdquo; FROM MARATHAHALLI.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── 16. Inverted 180° Wordmark ─── */
export const InvertedWordmark: React.FC<{ image: string }> = ({ image }) => {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  return (
    <AbsoluteFill>
      <FootageClip src={image} scrimOpacity={0.32} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            fontFamily: vicelandTheme.fonts.wordmark,
            fontSize: isPortrait ? width * 0.16 : width * 0.125,
            color: white,
            letterSpacing: "0.06em",
            transform: "rotate(180deg)",
          }}
        >
          NAYAAB
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ─── 17. NOW / NEXT / LATER Matrix ─── */
interface MatrixItem {
  col: string;
  title: string;
  area: string;
  image: string;
}

export const NowNextLaterMatrix: React.FC<{ items: MatrixItem[] }> = ({
  items,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const visibleCols = frame < 16 ? 1 : frame < 32 ? 2 : 3;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: paper,
        justifyContent: "center",
        padding: isPortrait ? "96px 56px" : "80px 110px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          gap: isPortrait ? 44 : 56,
          width: "100%",
        }}
      >
        {items.map((item, idx) => (
          <div
            key={item.col}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: isPortrait ? "row" : "column",
              alignItems: isPortrait ? "center" : "flex-start",
              gap: isPortrait ? 28 : 20,
              opacity: idx < visibleCols ? 1 : 0,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: isPortrait ? 12 : 18,
                width: isPortrait ? "52%" : "100%",
              }}
            >
              <div
                style={{
                  fontFamily: vicelandTheme.fonts.wordmark,
                  fontSize: isPortrait ? 60 : 52,
                  color: ink,
                }}
              >
                {item.col}
              </div>

              {!isPortrait && (
                <div style={{ width: "100%", aspectRatio: "1 / 1", overflow: "hidden" }}>
                  <Img
                    src={staticFile(item.image)}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              )}

              <div
                style={{
                  fontFamily: vicelandTheme.fonts.body,
                  fontSize: isPortrait ? 34 : 26,
                  fontWeight: 700,
                  color: ink,
                  lineHeight: 1.2,
                }}
              >
                <div>{item.title}</div>
                <div style={{ opacity: 0.65 }}>{item.area}</div>
              </div>
            </div>

            {isPortrait && (
              <div style={{ width: "44%", aspectRatio: "4 / 3", overflow: "hidden" }}>
                <Img
                  src={staticFile(item.image)}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: isPortrait ? 56 : 48,
          left: isPortrait ? 56 : 110,
          fontFamily: vicelandTheme.fonts.wordmark,
          fontSize: 20,
          color: ink,
        }}
      >
        NAYAAB
      </div>
    </AbsoluteFill>
  );
};

/* ─── 18. Utility CTA Card ─── */
export const UtilityCard: React.FC<{ line1: string; line2: string }> = ({
  line1,
  line2,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const showLine2 = frame >= 10;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: paper,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 48px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 10,
          fontFamily: vicelandTheme.fonts.wordmark,
          fontSize: isPortrait ? width * 0.088 : width * 0.062,
          color: ink,
          lineHeight: 1.05,
        }}
      >
        <div>{line1}</div>
        <div style={{ opacity: showLine2 ? 1 : 0, color: nayaabOrange }}>{line2}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ─── 19. Outro Split Convergence & Silence Slam (outro_step.jpg) ─── */
const BENGALURU_SCRIPTS = ["NAYAAB", "ನಯಾಬ್", "नायाब", "نایاب"];

export const OutroSplitConvergence: React.FC<{
  clips: string[];
}> = ({ clips }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const wordSize = isPortrait ? width * 0.14 : width * 0.115;

  // f 0..54: NAY   AAB converging over 7-frame photo cuts
  // f 54..97: Snapped together ("NAYAAB") over rapid cuts + multi-script flash
  // f 97..122: Hard slam onto #EDF1EC paper ("NAYAAB" + "FIND YOUR CROWD · BENGALURU")
  // f 122..128: logo.png flash
  // f 128+: black

  if (frame >= 128) {
    return <AbsoluteFill style={{ backgroundColor: black }} />;
  }

  if (frame >= 122) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: paper,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Img
          src={staticFile("images/logo.png")}
          style={{
            width: isPortrait ? 190 : 220,
            height: isPortrait ? 190 : 220,
            objectFit: "contain",
          }}
        />
      </AbsoluteFill>
    );
  }

  if (frame >= 97) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: paper,
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div
          style={{
            fontFamily: vicelandTheme.fonts.wordmark,
            fontSize: wordSize,
            color: ink,
            letterSpacing: "-0.04em",
            lineHeight: 0.92,
          }}
        >
          NAYAAB
        </div>
        <div
          style={{
            fontFamily: vicelandTheme.fonts.display,
            fontSize: isPortrait ? 26 : 28,
            fontWeight: 800,
            color: ink,
            letterSpacing: "0.14em",
            opacity: frame >= 103 ? 1 : 0,
          }}
        >
          FIND YOUR CROWD · BENGALURU
        </div>
      </AbsoluteFill>
    );
  }

  const maxGap = isPortrait ? width * 0.14 : width * 0.18;
  const gap = interpolate(frame, [8, 54], [maxGap, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Flash multi-script briefly at f 70..90 while snapped together
  const scriptIdx =
    frame >= 66 && frame < 90 ? Math.floor((frame - 66) / 6) % BENGALURU_SCRIPTS.length : 0;

  const segs: ClipSegment[] = [];
  for (let f = 0, idx = 0; f < 97; f += 7, idx++) {
    segs.push({
      src: clips[idx % clips.length],
      from: f,
      duration: Math.min(7, 97 - f),
    });
  }

  return (
    <AbsoluteFill>
      {segs.map((seg, i) => (
        <Sequence key={i} from={seg.from} durationInFrames={seg.duration}>
          <FootageClip src={seg.src} scrimOpacity={0.28} />
        </Sequence>
      ))}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        {frame >= 54 ? (
          <div
            style={{
              fontFamily: vicelandTheme.fonts.multiScript,
              fontSize: wordSize,
              fontWeight: 900,
              color: white,
              letterSpacing: scriptIdx === 0 ? "-0.04em" : "0",
              lineHeight: 0.95,
            }}
          >
            {BENGALURU_SCRIPTS[scriptIdx]}
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              fontFamily: vicelandTheme.fonts.wordmark,
              fontSize: wordSize,
              color: white,
              letterSpacing: "-0.04em",
              lineHeight: 0.92,
            }}
          >
            <span style={{ transform: `translateX(${-gap}px)` }}>NAY</span>
            <span style={{ transform: `translateX(${gap}px)` }}>AAB</span>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
