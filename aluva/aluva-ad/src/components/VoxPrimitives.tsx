import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {fonts, onTwos, theme} from "../theme";
import {captions} from "../captions";

/** Subtle paper grain + editorial desk grid backdrop, matching Vox paper/slate canvases. */
export const PaperBackdrop: React.FC<{
  mode?: "light" | "dark";
  showGrid?: boolean;
}> = ({mode = "light", showGrid = true}) => {
  const isLight = mode === "light";
  const bg = isLight ? theme.paperBg : theme.slateBg;
  const gridColor = isLight ? "rgba(30, 26, 22, 0.055)" : "rgba(155, 180, 216, 0.07)";
  const subGridColor = isLight ? "rgba(30, 26, 22, 0.025)" : "rgba(155, 180, 216, 0.03)";

  return (
    <AbsoluteFill style={{backgroundColor: bg, overflow: "hidden"}}>
      {showGrid && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, ${gridColor} 1px, transparent 1px),
              linear-gradient(to bottom, ${gridColor} 1px, transparent 1px),
              linear-gradient(to right, ${subGridColor} 1px, transparent 1px),
              linear-gradient(to bottom, ${subGridColor} 1px, transparent 1px)
            `,
            backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px",
          }}
        />
      )}
      {/* Subtle radial paper vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isLight
            ? "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.35) 0%, rgba(215,205,190,0.22) 100%)"
            : "radial-gradient(circle at 50% 45%, rgba(32,42,64,0.35) 0%, rgba(10,13,20,0.55) 100%)",
          pointerEvents: "none",
        }}
      />
      {/* Tactile SVG paper-fiber noise overlay */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          opacity: isLight ? 0.045 : 0.035,
          mixBlendMode: isLight ? "multiply" : "screen",
          pointerEvents: "none",
        }}
      >
        <filter id="vox-paper-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#vox-paper-noise)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Small masking-tape tab at top corners of paper cutouts (seen in Vox parrot cutouts). */
export const TapeStrip: React.FC<{
  rotate?: number;
  width?: number;
  style?: React.CSSProperties;
}> = ({rotate = -4, width = 108, style}) => (
  <div
    style={{
      width,
      height: 28,
      backgroundColor: "rgba(236, 224, 184, 0.85)",
      borderLeft: "2px dashed rgba(160, 145, 110, 0.45)",
      borderRight: "2px dashed rgba(160, 145, 110, 0.45)",
      boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
      transform: `rotate(${rotate}deg)`,
      ...style,
    }}
  />
);

/** Paper cutout card that pops in "on twos" (15 fps stepped spring) with subtle rotation. */
export const PaperCutout: React.FC<{
  delay?: number;
  tiltDeg?: number;
  tornEdge?: boolean;
  tape?: boolean;
  bg?: string;
  borderColor?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  delay = 0,
  tiltDeg = 0,
  tornEdge = false,
  tape = false,
  bg = theme.paperCard,
  borderColor = "rgba(30, 26, 22, 0.12)",
  style,
  children,
}) => {
  const rawFrame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const f = onTwos(Math.max(0, rawFrame - delay));

  const p = spring({
    frame: f,
    fps,
    config: {damping: 16, stiffness: 220, mass: 0.7},
  });

  const visible = rawFrame >= delay;
  const scale = interpolate(p, [0, 1], [0.88, 1]);
  const translateY = interpolate(p, [0, 1], [28, 0]);
  const rot = interpolate(p, [0, 1], [tiltDeg - 2.5, tiltDeg]);

  return (
    <div
      style={{
        position: "relative",
        opacity: visible ? Math.min(1, p * 1.4) : 0,
        transform: `translateY(${translateY}px) scale(${scale}) rotate(${rot}deg)`,
        backgroundColor: bg,
        border: `1.5px solid ${borderColor}`,
        borderRadius: tornEdge ? 2 : 6,
        boxShadow: "0 18px 42px rgba(20, 16, 12, 0.18), 0 3px 8px rgba(20, 16, 12, 0.10)",
        clipPath: tornEdge
          ? "polygon(0% 1.5%, 4% 0%, 9% 1.8%, 14% 0.2%, 20% 1.4%, 26% 0.1%, 33% 1.6%, 40% 0.3%, 47% 1.5%, 54% 0%, 61% 1.7%, 68% 0.2%, 75% 1.4%, 82% 0.1%, 89% 1.6%, 95% 0.3%, 100% 1.5%, 100% 98.5%, 94% 100%, 88% 98.3%, 81% 99.8%, 74% 98.4%, 67% 99.9%, 60% 98.5%, 52% 99.7%, 45% 98.3%, 38% 100%, 31% 98.6%, 24% 99.8%, 17% 98.4%, 10% 99.9%, 4% 98.5%, 0% 99.7%)"
          : undefined,
        ...style,
      }}
    >
      {tape && (
        <TapeStrip
          rotate={tiltDeg >= 0 ? -5 : 5}
          style={{position: "absolute", top: -14, left: "50%", marginLeft: -54, zIndex: 5}}
        />
      )}
      {children}
    </div>
  );
};

/** Signature Vox marker highlighter sweep across text (uses multiply on light paper). */
export const HighlighterSweep: React.FC<{
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  color?: string;
  mode?: "light" | "dark";
  style?: React.CSSProperties;
}> = ({
  children,
  delay = 8,
  duration = 14,
  color = theme.voxYellow,
  mode = "light",
  style,
}) => {
  const frame = useCurrentFrame();
  const f = onTwos(frame);
  const progress = interpolate(f, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: theme.easeOut,
  });

  return (
    <span style={{position: "relative", display: "inline-block", ...style}}>
      <span
        style={{
          position: "absolute",
          left: "-4px",
          right: "-4px",
          top: "8%",
          bottom: "4%",
          backgroundColor: color,
          transformOrigin: "left center",
          transform: `scaleX(${progress}) skewX(-4deg)`,
          mixBlendMode: mode === "light" ? "multiply" : "normal",
          opacity: mode === "light" ? 0.92 : 0.38,
          borderRadius: 3,
          zIndex: 0,
        }}
      />
      <span style={{position: "relative", zIndex: 1}}>{children}</span>
    </span>
  );
};

/** Animated hand-drawn SVG circle, underline, or arrow (strokeDashoffset reveal). */
export const InkStroke: React.FC<{
  type: "circle" | "underline" | "arrow";
  width: number;
  height: number;
  delay?: number;
  duration?: number;
  color?: string;
  strokeWidth?: number;
  style?: React.CSSProperties;
}> = ({
  type,
  width,
  height,
  delay = 10,
  duration = 14,
  color = theme.voxRed,
  strokeWidth = 5,
  style,
}) => {
  const frame = useCurrentFrame();
  const f = onTwos(frame);
  const p = interpolate(f, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: theme.easeOut,
  });

  let d = "";
  let len = 600;
  if (type === "circle") {
    const cx = width / 2;
    const cy = height / 2;
    const rx = width * 0.45;
    const ry = height * 0.42;
    d = `M ${cx - rx * 0.7} ${cy - ry * 0.85} C ${cx + rx * 0.6} ${cy - ry * 1.15}, ${cx + rx * 1.1} ${cy - ry * 0.2}, ${cx + rx * 0.85} ${cy + ry * 0.6} C ${cx + rx * 0.5} ${cy + ry * 1.15}, ${cx - rx * 0.95} ${cy + ry * 0.95}, ${cx - rx * 0.95} ${cy - ry * 0.1} C ${cx - rx * 0.95} ${cy - ry * 0.65}, ${cx - rx * 0.4} ${cy - ry * 0.9}, ${cx + rx * 0.15} ${cy - ry * 0.85}`;
    len = (width + height) * 2.4;
  } else if (type === "underline") {
    const y = height * 0.6;
    d = `M 6 ${y + 3} Q ${width * 0.45} ${y - 6}, ${width - 6} ${y + 1}`;
    len = width * 1.15;
  } else {
    d = `M 8 ${height * 0.5} Q ${width * 0.5} ${height * 0.35}, ${width - 14} ${height * 0.5} M ${width - 30} ${height * 0.28} L ${width - 10} ${height * 0.5} L ${width - 30} ${height * 0.72}`;
    len = width * 1.5;
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{overflow: "visible", pointerEvents: "none", ...style}}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - p)}
      />
    </svg>
  );
};

/** Authentic academic research paper cutout with journal masthead + highlighted lines. */
export const ResearchPaperCard: React.FC<{
  journal: string;
  meta: string;
  title: string;
  authors: string;
  abstractLead: string;
  highlightLine: string;
  abstractTail: string;
  highlightDelay?: number;
  cardDelay?: number;
  tiltDeg?: number;
  width?: number;
  style?: React.CSSProperties;
}> = ({
  journal,
  meta,
  title,
  authors,
  abstractLead,
  highlightLine,
  abstractTail,
  highlightDelay = 24,
  cardDelay = 0,
  tiltDeg = -1,
  width = 880,
  style,
}) => {
  const frame = useCurrentFrame();
  // Subtle documentary push-in drift on the paper once landed
  const drift = interpolate(frame, [cardDelay, cardDelay + 180], [1, 1.035], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <PaperCutout
      delay={cardDelay}
      tiltDeg={tiltDeg}
      tornEdge
      tape
      bg="#FCFBF7"
      borderColor="rgba(30, 26, 22, 0.22)"
      style={{
        width,
        padding: "30px 38px 34px",
        ...style,
      }}
    >
      <div style={{transform: `scale(${drift})`, transformOrigin: "center top"}}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            borderBottom: `2px solid ${theme.paperInk}`,
            paddingBottom: 8,
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: fonts.sans,
              fontWeight: 800,
              fontSize: 16,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: theme.voxRed,
            }}
          >
            {journal}
          </span>
          <span
            style={{
              fontFamily: fonts.mono,
              fontSize: 14,
              color: theme.paperMuted,
            }}
          >
            {meta}
          </span>
        </div>

        <h3
          style={{
            margin: "0 0 10px",
            fontFamily: fonts.serif,
            fontWeight: 700,
            fontSize: 31,
            lineHeight: 1.18,
            color: theme.paperInk,
            letterSpacing: "-0.015em",
          }}
        >
          {title}
        </h3>

        <div
          style={{
            fontFamily: fonts.sans,
            fontSize: 16,
            fontWeight: 600,
            color: theme.nightBlue,
            marginBottom: 16,
          }}
        >
          {authors}
        </div>

        <div
          style={{
            borderTop: `1px solid ${theme.paperRule}`,
            paddingTop: 14,
            fontFamily: fonts.serif,
            fontSize: 20,
            lineHeight: 1.5,
            color: "#2C2722",
          }}
        >
          <span
            style={{
              fontFamily: fonts.sans,
              fontWeight: 700,
              fontSize: 12,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: theme.paperMuted,
              marginRight: 10,
            }}
          >
            Abstract
          </span>
          <span>{abstractLead} </span>
          <HighlighterSweep delay={highlightDelay} duration={16} color={theme.voxYellow}>
            <strong style={{fontWeight: 700, color: theme.paperInk}}>{highlightLine}</strong>
          </HighlighterSweep>
          <span> {abstractTail}</span>
        </div>
      </div>
    </PaperCutout>
  );
};

/** Vox yellow-bordered talking-head card for 9:16 presenter video on a 16:9 canvas. */
export const PresenterCard: React.FC<{
  videoSrc: string;
  tag?: string;
  subtitle?: string;
  width?: number;
  height?: number;
  accentColor?: string;
  mode?: "light" | "dark";
  delay?: number;
  tiltDeg?: number;
  startFrom?: number;
  style?: React.CSSProperties;
}> = ({
  videoSrc,
  tag = "ALUVA · ON-DEVICE CNS READINESS",
  subtitle,
  width = 480,
  height = 820,
  accentColor = theme.voxYellow,
  mode = "light",
  delay = 0,
  tiltDeg = 0,
  startFrom = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {damping: 20, stiffness: 180},
  });
  const translateY = interpolate(p, [0, 1], [18, 0]);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        transform: `translateY(${translateY}px) rotate(${tiltDeg}deg)`,
        borderRadius: 8,
        border: `4px solid ${accentColor}`,
        boxShadow:
          mode === "light"
            ? "0 24px 54px rgba(20, 16, 12, 0.24)"
            : "0 24px 54px rgba(0, 0, 0, 0.55)",
        overflow: "hidden",
        backgroundColor: "#141820",
        ...style,
      }}
    >
      <OffthreadVideo
        src={staticFile(videoSrc)}
        trimBefore={startFrom}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 25%",
        }}
      />
      {/* Lower-third dark charcoal Vox label bar */}
      <div
        style={{
          position: "absolute",
          left: 14,
          right: 14,
          bottom: 14,
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <div
          style={{
            alignSelf: "flex-start",
            backgroundColor: "#161618",
            color: "#F6F3EE",
            padding: "7px 14px",
            borderRadius: 3,
            borderLeft: `4px solid ${accentColor}`,
            fontFamily: fonts.sans,
            fontWeight: 700,
            fontSize: 15,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {tag}
        </div>
        {subtitle && (
          <div
            style={{
              alignSelf: "flex-start",
              backgroundColor: "rgba(22, 22, 24, 0.92)",
              color: theme.slateMuted,
              padding: "4px 12px",
              borderRadius: 3,
              fontFamily: fonts.mono,
              fontSize: 13,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};

/** Sleek smartphone frame displaying actual Android app captures or live screenrecordings. */
export const PhoneMockup: React.FC<{
  imageSrc?: string;
  videoSrc?: string;
  caption?: string;
  accentColor?: string;
  height?: number;
  delay?: number;
  tiltDeg?: number;
  style?: React.CSSProperties;
}> = ({
  imageSrc,
  videoSrc,
  caption,
  accentColor = theme.skyBlue,
  height = 760,
  delay = 0,
  tiltDeg = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {damping: 18, stiffness: 170},
  });
  const width = Math.round(height * (720 / 1636)) + 22;
  const translateY = interpolate(p, [0, 1], [36, 0]);
  const scale = interpolate(p, [0, 1], [0.94, 1]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        opacity: Math.min(1, p * 1.4),
        transform: `translateY(${translateY}px) scale(${scale}) rotate(${tiltDeg}deg)`,
        ...style,
      }}
    >
      <div
        style={{
          width,
          height: height + 22,
          borderRadius: 36,
          padding: 11,
          backgroundColor: "#14161D",
          border: `2.5px solid ${accentColor}`,
          boxShadow: "0 26px 60px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255,255,255,0.08) inset",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 26,
            overflow: "hidden",
            backgroundColor: "#0E1117",
          }}
        >
          {videoSrc ? (
            <OffthreadVideo
              src={staticFile(videoSrc)}
              muted
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          ) : imageSrc ? (
            <Img
              src={staticFile(imageSrc)}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          ) : null}
        </div>
      </div>
      {caption && (
        <div
          style={{
            backgroundColor: "#181A20",
            color: "#F6F3EE",
            padding: "6px 14px",
            borderRadius: 4,
            fontFamily: fonts.mono,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "0.04em",
            borderBottom: `3px solid ${accentColor}`,
          }}
        >
          {caption}
        </div>
      )}
    </div>
  );
};

/** Full-frame paper slide wipe (seen in Vox OK 43s) to transition cleanly between acts. */
export const PaperSlideWipe: React.FC<{
  startFrame: number;
  duration?: number;
  color?: string;
  direction?: "up" | "left";
}> = ({startFrame, duration = 12, color = theme.paperBg, direction = "up"}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > startFrame + duration) return null;

  const p = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: theme.easeInOut,
  });

  const transform =
    direction === "up"
      ? `translateY(${interpolate(p, [0, 1], [0, -1120])}px) rotate(${interpolate(p, [0, 1], [0, -1.5])}deg)`
      : `translateX(${interpolate(p, [0, 1], [0, -1980])}px)`;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        transform,
        boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
        zIndex: 40,
        pointerEvents: "none",
      }}
    />
  );
};

/** Persistent minimal editorial chapter & progress strip at the top-right / bottom edge. */
export const EditorialChrome: React.FC<{
  chapter: string;
  mode?: "light" | "dark";
  progress: number;
}> = ({chapter, mode = "light", progress}) => {
  const isLight = mode === "light";
  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      {/* Top-right subtle Vox-style brand & chapter stamp */}
      <div
        style={{
          position: "absolute",
          top: 28,
          right: 44,
          display: "flex",
          alignItems: "center",
          gap: 12,
          backgroundColor: isLight ? "rgba(30,26,22,0.88)" : "rgba(246,243,238,0.12)",
          border: isLight ? "none" : "1px solid rgba(237,230,218,0.22)",
          color: theme.paperBg,
          padding: "7px 16px",
          borderRadius: 4,
        }}
      >
        <span
          style={{
            fontFamily: fonts.sans,
            fontWeight: 800,
            fontSize: 16,
            letterSpacing: "-0.02em",
            color: theme.voxYellow,
          }}
        >
          aluva
        </span>
        <span style={{opacity: 0.4}}>|</span>
        <span
          style={{
            fontFamily: fonts.mono,
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "#F6F3EE",
          }}
        >
          {chapter}
        </span>
      </div>

      {/* Bottom 4px progress hairline */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 5,
          backgroundColor: isLight ? "rgba(30,26,22,0.08)" : "rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            width: `${Math.min(100, Math.max(0, progress * 100))}%`,
            height: "100%",
            backgroundColor: theme.voxYellow,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Clean editorial Google-Font captions synced word-by-word to Sarvam timestamps. */
export const CaptionsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const active = captions.find((c) => frame >= c.from && frame < c.to);
  if (!active) return null;

  const fadeIn = interpolate(frame, [active.from, active.from + 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 22,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
        opacity: fadeIn,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(18, 20, 26, 0.90)",
          border: "1px solid rgba(246, 243, 238, 0.16)",
          borderRadius: 8,
          padding: "9px 22px",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.28)",
          maxWidth: 1120,
          textAlign: "center",
          fontFamily: fonts.caption,
          fontSize: 27,
          fontWeight: 600,
          lineHeight: 1.32,
          letterSpacing: "-0.005em",
          whiteSpace: "nowrap",
        }}
      >
        {active.words.map((w, idx) => {
          const isCurrent = frame >= w.from && frame < w.to;
          const isSpoken = frame >= w.to;
          return (
            <span
              key={`${w.from}-${idx}`}
              style={{
                color: isCurrent
                  ? theme.voxYellow
                  : isSpoken
                    ? "#F6F3EE"
                    : "rgba(246, 243, 238, 0.62)",
              }}
            >
              {w.text}
              {idx < active.words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </div>
    </div>
  );
};
