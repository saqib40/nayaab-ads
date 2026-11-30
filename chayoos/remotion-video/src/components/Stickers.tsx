import React from "react";

/**
 * Subtle tactile film-grain / paper overlay for color mats.
 */
export const TactileGrainOverlay: React.FC<{ opacity?: number }> = ({
  opacity = 0.08,
}) => (
  <svg
    style={{
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      opacity,
      mixBlendMode: "overlay",
    }}
  >
    <filter id="nostalgiaGrain">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.82"
        numOctaves="3"
        stitchTiles="stitch"
      />
    </filter>
    <rect width="100%" height="100%" filter="url(#nostalgiaGrain)" />
  </svg>
);

/**
 * Live-ticking Kitchen Order Ticket memory (real items from p24).
 */
export const LiveKdsOrderCard: React.FC<{
  localFrame: number;
  style?: React.CSSProperties;
}> = ({ localFrame, style }) => {
  const seconds = 20 + Math.floor(localFrame / 8);
  const activeRow = Math.floor(localFrame / 5) % 5;
  const items: Array<[string, string]> = [
    ["Strawberry Shake", "1"],
    ["Samosa Matar Chaat", "1"],
    ["Palak Patta Crispies", "1"],
    ["Vada Pav", "2"],
    ["Cheese Masala Maggi", "1"],
  ];

  return (
    <div
      style={{
        width: 268,
        backgroundColor: "#EBF2FC",
        border: "3.5px solid #142235",
        borderRadius: 8,
        padding: "14px 16px",
        fontFamily: "'Courier New', Courier, monospace",
        color: "#111A24",
        boxShadow: "0 16px 32px rgba(0,0,0,0.38)",
        transform: "rotate(-2.2deg)",
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "2px dashed #4E6E96",
          paddingBottom: 6,
          marginBottom: 8,
          fontWeight: 900,
          fontSize: 16,
          color: "#0D47A1",
        }}
      >
        <span>TOKEN #08</span>
        <span
          style={{
            backgroundColor: "#0D47A1",
            color: "#FFF",
            padding: "1px 6px",
            borderRadius: 4,
            fontSize: 14,
          }}
        >
          00:{String(seconds).padStart(2, "0")}
        </span>
      </div>
      {items.map(([item, qty], idx) => {
        const isHot = idx === activeRow;
        return (
          <div
            key={item}
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 13.5,
              fontWeight: 800,
              lineHeight: 1.55,
              padding: "1px 5px",
              borderRadius: 3,
              backgroundColor: isHot ? "#FFE0B2" : "transparent",
              color: isHot ? "#9A1B0D" : "#B71C1C",
            }}
          >
            <span>{item}</span>
            <span style={{ color: "#111" }}>{qty}</span>
          </div>
        );
      })}
      <div
        style={{
          marginTop: 8,
          paddingTop: 5,
          borderTop: "2px solid #1B253B",
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: 0.7,
          color: "#1B253B",
          textAlign: "center",
        }}
      >
        LATE SHIFT • GODSPEED
      </div>
    </div>
  );
};

/**
 * Rapidly scrolling thermal receipt rush (a flash of endless shift tickets, not a brand ad).
 */
export const ThermalReceiptRush: React.FC<{
  progress: number; // 0..1
}> = ({ progress }) => {
  const lines = [
    "LATE SHIFT • TICKET ROLL",
    "------------------------------",
    "TOKEN #08  1x BUN SAMOSA",
    "TOKEN #09  2x VADA PAV",
    "TOKEN #10-99: GOOD LUCK",
    "------------------------------",
    "  1x STRAWBERRY SHAKE",
    "  1x SAMOSA MATAR CHAAT",
    "  1x PALAK PATTA CRISPIES",
    "  1x EXTRA ONION (WHY?)",
    "  1x CHEESE MASALA MAGGI",
    "  1x CHICKEN TIKKA ROLL",
    "------------------------------",
    "TOTAL STEPS: 41,200",
    "EST. RECOVERY: 3 BUSINESS YRS",
    "------------------------------",
    "CLOCKED OUT FOR GOOD.",
    "LET IT RIP.",
  ];
  const scrollY = -progress * 420;

  return (
    <div
      style={{
        width: 390,
        height: 760,
        backgroundColor: "#FAF7EE",
        borderLeft: "2px solid #D8D2C5",
        borderRight: "2px solid #D8D2C5",
        boxShadow: "0 24px 55px rgba(0,0,0,0.45)",
        overflow: "hidden",
        position: "relative",
        padding: "0 26px",
        fontFamily: "'Courier New', Courier, monospace",
        color: "#1F1E1C",
      }}
    >
      <div
        style={{
          transform: `translateY(${scrollY}px)`,
          paddingTop: 40,
        }}
      >
        {[...lines, ...lines].map((line, i) => {
          const isBold =
            line.includes("SHIFT") ||
            line.includes("TOKEN") ||
            line.includes("CLOCKED") ||
            line.includes("LET IT RIP");
          return (
            <div
              key={`${i}-${line}`}
              style={{
                fontSize: isBold ? 21 : 18,
                fontWeight: isBold ? 900 : 700,
                lineHeight: 1.75,
                letterSpacing: isBold ? 0.8 : 0.2,
                color: line.includes("CLOCKED")
                  ? "#1B253B"
                  : line.includes("PRIORITY") || line.includes("LET IT RIP")
                    ? "#B71C1C"
                    : "#222",
              }}
            >
              {line}
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 36,
          background:
            "linear-gradient(to bottom, rgba(235,230,218,0.95), transparent)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 44,
          background:
            "linear-gradient(to top, rgba(235,230,218,0.95), transparent)",
        }}
      />
    </div>
  );
};

/**
 * Vintage worn plaque framing this personal chapter (not a brand sign).
 */
export const ChapterPlaque: React.FC<{ style?: React.CSSProperties }> = ({
  style,
}) => (
  <div
    style={{
      width: 420,
      backgroundColor: "#F3EED3",
      backgroundImage:
        "repeating-linear-gradient(90deg, rgba(0,0,0,0.035) 0px, rgba(0,0,0,0.035) 2px, transparent 2px, transparent 10px)",
      border: "6px solid #1C283B",
      outline: "3px solid #F3EED3",
      boxShadow: "0 14px 30px rgba(0,0,0,0.3)",
      padding: "16px 22px",
      textAlign: "center",
      color: "#1C283B",
      ...style,
    }}
  >
    <div
      style={{
        border: "2.5px solid #1C283B",
        padding: "10px 14px",
      }}
    >
      <div
        style={{
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: 4.5,
          textTransform: "uppercase",
          marginBottom: 2,
          fontFamily: "Georgia, serif",
        }}
      >
        CERTIFIED
      </div>
      <div
        style={{
          fontSize: 56,
          fontWeight: 900,
          lineHeight: 0.96,
          letterSpacing: 1.5,
          fontFamily: "Impact, 'Arial Black', sans-serif",
          textTransform: "uppercase",
        }}
      >
        SURVIVOR
      </div>
      <div
        style={{
          marginTop: 6,
          borderTop: "2px solid #1C283B",
          paddingTop: 5,
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: 3.2,
          textTransform: "uppercase",
          fontFamily: "Georgia, serif",
        }}
      >
        OF TOKEN #08
      </div>
    </div>
  </div>
);

/**
 * Framed personal handwritten note card (bittersweet nostalgia, echoing The Bear).
 */
export const NostalgicNoteCard: React.FC<{
  fontFamily: string;
  style?: React.CSSProperties;
}> = ({ fontFamily, style }) => {
  return (
    <div
      style={{
        width: 540,
        height: 350,
        backgroundColor: "#141414",
        padding: 14,
        borderRadius: 4,
        boxShadow: "0 20px 46px rgba(0,0,0,0.36)",
        transform: "rotate(-1.5deg)",
        display: "flex",
        ...style,
      }}
    >
      <div
        style={{
          flex: 1,
          backgroundColor: "#FBF9F3",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px 26px",
          fontFamily,
          color: "#1B1B1B",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 48,
            lineHeight: 1.05,
            fontWeight: 700,
            color: "#1B1B1B",
          }}
        >
          Left the job.
        </div>
        <div
          style={{
            fontSize: 46,
            lineHeight: 1.12,
            fontWeight: 700,
            marginTop: 10,
            color: "#2E2E2E",
          }}
        >
          Kept the trauma &amp;
        </div>
        <div
          style={{
            fontSize: 52,
            lineHeight: 1.05,
            fontWeight: 700,
            marginTop: 4,
            color: "#B71C1C",
          }}
        >
          two friends.
        </div>
      </div>
    </div>
  );
};

/**
 * Vintage ink-engraved Kettle & Kulhad illustration (nostalgic charcoal-navy ink).
 */
export const ChaiEngraving: React.FC<{ style?: React.CSSProperties }> = ({
  style,
}) => (
  <svg viewBox="0 0 600 420" style={style}>
    <g
      stroke="#1B253B"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M275 110 C258 84 295 62 276 34"
        strokeWidth="4"
        strokeDasharray="7 4"
      />
      <path d="M312 104 C298 76 332 54 316 24" strokeWidth="4.2" />
      <path
        d="M348 112 C336 86 364 68 352 44"
        strokeWidth="3.2"
        strokeDasharray="5 4"
      />
      <path
        d="M170 210 C155 210 142 290 165 322 L335 322 C358 290 345 210 330 210 Z"
        fill="#FFFFFF"
        strokeWidth="6"
      />
      <path
        d="M180 210 C192 178 308 178 320 210 Z"
        fill="#FFFFFF"
        strokeWidth="5.2"
      />
      <circle cx="250" cy="172" r="12" fill="#1B253B" strokeWidth="3" />
      <path
        d="M336 250 C372 246 392 214 405 190 L422 198 C406 238 378 278 340 292 Z"
        fill="#FFFFFF"
        strokeWidth="5.2"
      />
      <path d="M188 188 C142 128 358 128 312 188" strokeWidth="8" />
      {[226, 236, 246, 256, 266, 276, 286, 296, 306].map((y, idx) => (
        <line
          key={y}
          x1={168 + (idx % 2) * 8}
          y1={y}
          x2={235}
          y2={y}
          strokeWidth="2.2"
          opacity={0.78}
        />
      ))}
      <line x1="185" y1="220" x2="185" y2="314" strokeWidth="1.8" opacity="0.55" />
      <line x1="200" y1="220" x2="200" y2="314" strokeWidth="1.8" opacity="0.55" />
      <line x1="215" y1="220" x2="215" y2="314" strokeWidth="1.8" opacity="0.45" />

      <path
        d="M398 258 L412 326 C414 334 476 334 478 326 L492 258 Z"
        fill="#FFFFFF"
        strokeWidth="5.5"
      />
      <ellipse
        cx="445"
        cy="258"
        rx="47"
        ry="9"
        fill="#FFFFFF"
        strokeWidth="4.8"
      />
      <path d="M405 280 Q445 288 485 280" strokeWidth="2.8" />
      <path d="M408 298 Q445 306 482 298" strokeWidth="2.5" />
      {[416, 424, 432, 440].map((x) => (
        <line
          key={x}
          x1={x}
          y1="268"
          x2={x + 4}
          y2="322"
          strokeWidth="1.8"
          opacity="0.7"
        />
      ))}

      <path d="M120 332 Q310 342 510 332" strokeWidth="4" />
      <path
        d="M140 342 Q310 350 490 342"
        strokeWidth="2.2"
        strokeDasharray="8 6"
      />
      <path
        d="M118 320 C95 300 95 276 122 272 C134 290 132 308 118 320 Z"
        fill="#1B253B"
        strokeWidth="2"
      />
      <path
        d="M505 322 C528 302 528 278 501 274 C489 292 491 310 505 322 Z"
        fill="#1B253B"
        strokeWidth="2"
      />
    </g>
  </svg>
);
