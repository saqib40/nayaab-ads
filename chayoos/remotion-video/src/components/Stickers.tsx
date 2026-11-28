import React from "react";

/**
 * Layered Chaayos Iced Matcha-Strawberry Cup cutout sticker (inspired by p11).
 */
export const ChaayosCupSticker: React.FC<{ style?: React.CSSProperties }> = ({
  style,
}) => (
  <svg
    viewBox="0 0 260 360"
    style={{
      filter: "drop-shadow(0px 12px 18px rgba(0,0,0,0.28))",
      ...style,
    }}
  >
    {/* Straw */}
    <path
      d="M118 14 L138 112 L160 108 L142 10 Z"
      fill="#EFE6DE"
      stroke="#CFC2B8"
      strokeWidth="2"
    />
    {/* Cup body */}
    <path
      d="M54 136 L76 320 C78 334 182 334 184 320 L206 136 Z"
      fill="#D78E8B"
    />
    {/* Matcha top layer */}
    <path
      d="M54 136 L65 224 C95 232 165 228 195 222 L206 136 Z"
      fill="#435C22"
    />
    {/* Matcha foam */}
    <ellipse cx="130" cy="144" rx="73" ry="12" fill="#5A7532" />
    {/* Cup highlights & doodles */}
    <path
      d="M78 286 Q95 280 112 286 T146 286 T180 286"
      fill="none"
      stroke="rgba(255,255,255,0.55)"
      strokeWidth="2.5"
    />
    <text
      x="130"
      y="256"
      textAnchor="middle"
      fill="#FFFFFF"
      fontFamily="Georgia, serif"
      fontWeight="700"
      fontStyle="italic"
      fontSize="30"
      letterSpacing="-0.5"
    >
      Chaayos
    </text>
    {/* White dome lid */}
    <path
      d="M44 128 C44 106 216 106 216 128 L212 142 C180 152 80 152 48 142 Z"
      fill="#F7F7F5"
      stroke="#DADAD4"
      strokeWidth="2.5"
    />
    <ellipse
      cx="130"
      cy="126"
      rx="88"
      ry="13"
      fill="#FFFFFF"
      stroke="#D5D5CE"
      strokeWidth="2"
    />
    {/* Straw spout */}
    <path
      d="M115 118 L122 96 L152 96 L158 118 Z"
      fill="#F2F2EE"
      stroke="#D5D5CE"
      strokeWidth="2"
    />
  </svg>
);

/**
 * Tactile Kitchen Order Ticket sticker (data from p24).
 */
export const KdsTicketSticker: React.FC<{ style?: React.CSSProperties }> = ({
  style,
}) => (
  <div
    style={{
      width: 240,
      backgroundColor: "#EEF3FA",
      border: "3px solid #1C2733",
      borderRadius: 6,
      padding: "14px 16px",
      fontFamily: "'Courier New', Courier, monospace",
      color: "#141D28",
      boxShadow: "0 14px 28px rgba(0,0,0,0.34)",
      transform: "rotate(-2.5deg)",
      ...style,
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "2px dashed #517096",
        paddingBottom: 6,
        marginBottom: 8,
        fontWeight: 800,
        fontSize: 16,
        color: "#0D47A1",
      }}
    >
      <span>TOKEN #08</span>
      <span>00:22</span>
    </div>
    {[
      ["Strawberry Shake", "1"],
      ["Samosa Chaat", "1"],
      ["Palak Crispies", "1"],
      ["Vada Pav", "2"],
      ["Masala Maggi", "1"],
    ].map(([item, qty]) => (
      <div
        key={item}
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 14,
          fontWeight: 700,
          lineHeight: 1.55,
          color: "#B71C1C",
        }}
      >
        <span>{item}</span>
        <span style={{ color: "#111" }}>{qty}</span>
      </div>
    ))}
    <div
      style={{
        marginTop: 8,
        paddingTop: 5,
        borderTop: "2px solid #1C6B3A",
        fontSize: 11,
        fontWeight: 800,
        letterSpacing: 0.6,
        color: "#1C6B3A",
        textAlign: "center",
      }}
    >
      DINE IN + DELIVERY
    </div>
  </div>
);

/**
 * Vintage corrugated sign plaque inspired by "The Original Beef of Chicagoland".
 */
export const ChaayosSignPlaque: React.FC<{ style?: React.CSSProperties }> = ({
  style,
}) => (
  <div
    style={{
      width: 400,
      backgroundColor: "#F3EED3",
      backgroundImage:
        "repeating-linear-gradient(90deg, rgba(0,0,0,0.035) 0px, rgba(0,0,0,0.035) 2px, transparent 2px, transparent 10px)",
      border: "5px solid #163C32",
      outline: "3px solid #F3EED3",
      boxShadow: "0 12px 26px rgba(0,0,0,0.28)",
      padding: "16px 22px",
      textAlign: "center",
      color: "#123A30",
      ...style,
    }}
  >
    <div
      style={{
        border: "2px solid #163C32",
        padding: "10px 14px",
      }}
    >
      <div
        style={{
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: 4,
          textTransform: "uppercase",
          marginBottom: 2,
          fontFamily: "Georgia, serif",
        }}
      >
        THE ORIGINAL
      </div>
      <div
        style={{
          fontSize: 54,
          fontWeight: 900,
          lineHeight: 0.95,
          letterSpacing: 1.5,
          fontFamily: "Impact, 'Arial Black', sans-serif",
          textTransform: "uppercase",
        }}
      >
        CHAAYOS
      </div>
      <div
        style={{
          marginTop: 6,
          borderTop: "2px solid #163C32",
          paddingTop: 5,
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: 3.2,
          textTransform: "uppercase",
          fontFamily: "Georgia, serif",
        }}
      >
        EXPERIMENTS WITH CHAI
      </div>
    </div>
  </div>
);

/**
 * Isolated Strawberry Shake cup illustration (callback to p17) for Scene 11.
 */
export const StrawberryShakeCutout: React.FC<{ style?: React.CSSProperties }> = ({
  style,
}) => (
  <svg
    viewBox="0 0 240 310"
    style={{
      filter: "drop-shadow(0px 14px 20px rgba(0,0,0,0.16))",
      ...style,
    }}
  >
    {/* Clear plastic rim */}
    <ellipse
      cx="120"
      cy="54"
      rx="78"
      ry="15"
      fill="#F5F3F1"
      stroke="#CFC8C4"
      strokeWidth="3"
    />
    {/* Cup body */}
    <path
      d="M46 58 L70 264 C72 282 168 282 170 264 L194 58 Z"
      fill="#B86B70"
    />
    {/* Swirl / depth */}
    <path
      d="M52 72 L73 256 C86 266 105 268 115 268 L106 72 Z"
      fill="#A5575D"
      opacity="0.65"
    />
    {/* Top surface of shake */}
    <ellipse cx="120" cy="68" rx="71" ry="12" fill="#C97F84" />
    <circle cx="96" cy="66" r="5" fill="#9E4850" />
    {/* White sun & doodle graphics matching real Chaayos cup in p17 */}
    <g stroke="rgba(255,255,255,0.75)" strokeWidth="2.2" fill="none">
      <circle cx="88" cy="146" r="14" />
      <line x1="88" y1="120" x2="88" y2="128" />
      <line x1="88" y1="164" x2="88" y2="172" />
      <line x1="62" y1="146" x2="70" y2="146" />
      <line x1="106" y1="146" x2="114" y2="146" />
      <line x1="70" y1="128" x2="76" y2="134" />
      <line x1="100" y1="158" x2="106" y2="164" />
      <line x1="106" y1="128" x2="100" y2="134" />
      <line x1="76" y1="158" x2="70" y2="164" />
      <path d="M68 228 Q84 220 100 228 T132 228 T164 228" />
      <path d="M69 237 Q85 229 101 237 T133 237 T163 237" />
    </g>
    <text
      x="148"
      y="165"
      textAnchor="middle"
      fill="rgba(255,255,255,0.9)"
      fontFamily="Georgia, serif"
      fontWeight="700"
      fontStyle="italic"
      fontSize="26"
    >
      Chaayos
    </text>
    {/* Rim lip highlight */}
    <path
      d="M42 54 C42 66 198 66 198 54"
      fill="none"
      stroke="#E6E2DE"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Vintage ink-engraved Chaayos Kettle & Steaming Kulhad illustration for Finale.
 */
export const ChaiEngraving: React.FC<{ style?: React.CSSProperties }> = ({
  style,
}) => (
  <svg viewBox="0 0 600 420" style={style}>
    <g
      stroke="#1D2B42"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Decorative steam swirls */}
      <path
        d="M275 110 C258 84 295 62 276 34"
        strokeWidth="3.2"
        strokeDasharray="6 4"
      />
      <path d="M312 104 C298 76 332 54 316 24" strokeWidth="3.5" />
      <path
        d="M348 112 C336 86 364 68 352 44"
        strokeWidth="2.6"
        strokeDasharray="5 4"
      />

      {/* Kettle body */}
      <path
        d="M170 210 C155 210 142 290 165 322 L335 322 C358 290 345 210 330 210 Z"
        fill="#FFFFFF"
        strokeWidth="5"
      />
      {/* Kettle lid & knob */}
      <path
        d="M180 210 C192 178 308 178 320 210 Z"
        fill="#FFFFFF"
        strokeWidth="4.5"
      />
      <circle cx="250" cy="172" r="12" fill="#1D2B42" strokeWidth="3" />
      {/* Kettle spout */}
      <path
        d="M336 250 C372 246 392 214 405 190 L422 198 C406 238 378 278 340 292 Z"
        fill="#FFFFFF"
        strokeWidth="4.5"
      />
      {/* Kettle handle */}
      <path
        d="M188 188 C142 128 358 128 312 188"
        strokeWidth="7"
      />
      {/* Cross-hatching shading inside kettle */}
      {[226, 236, 246, 256, 266, 276, 286, 296, 306].map((y, idx) => (
        <line
          key={y}
          x1={168 + (idx % 2) * 8}
          y1={y}
          x2={235}
          y2={y}
          strokeWidth="1.8"
          opacity={0.75}
        />
      ))}
      <line x1="185" y1="220" x2="185" y2="314" strokeWidth="1.6" opacity="0.5" />
      <line x1="200" y1="220" x2="200" y2="314" strokeWidth="1.6" opacity="0.5" />
      <line x1="215" y1="220" x2="215" y2="314" strokeWidth="1.6" opacity="0.4" />

      {/* Kulhad clay cup beside kettle */}
      <path
        d="M398 258 L412 326 C414 334 476 334 478 326 L492 258 Z"
        fill="#FFFFFF"
        strokeWidth="4.5"
      />
      <ellipse cx="445" cy="258" rx="47" ry="9" fill="#FFFFFF" strokeWidth="4" />
      {/* Kulhad ribbing & etching */}
      <path d="M405 280 Q445 288 485 280" strokeWidth="2.5" />
      <path d="M408 298 Q445 306 482 298" strokeWidth="2.2" />
      {[416, 424, 432, 440].map((x) => (
        <line key={x} x1={x} y1="268" x2={x + 4} y2="322" strokeWidth="1.6" opacity="0.65" />
      ))}

      {/* Tea leaves & ground shadow */}
      <path d="M120 332 Q310 342 510 332" strokeWidth="3.5" />
      <path d="M140 342 Q310 350 490 342" strokeWidth="1.8" strokeDasharray="8 6" />
      <path
        d="M118 320 C95 300 95 276 122 272 C134 290 132 308 118 320 Z"
        fill="#1D2B42"
        strokeWidth="2"
      />
      <path
        d="M505 322 C528 302 528 278 501 274 C489 292 491 310 505 322 Z"
        fill="#1D2B42"
        strokeWidth="2"
      />
    </g>
  </svg>
);

/**
 * Framed handwritten note card (inspired by "I love you dude. Let it rip" card).
 */
export const HandwrittenNoteCard: React.FC<{
  fontFamily: string;
  style?: React.CSSProperties;
}> = ({ fontFamily, style }) => (
  <div
    style={{
      width: 520,
      height: 330,
      backgroundColor: "#141414",
      padding: 14,
      borderRadius: 4,
      boxShadow: "0 18px 40px rgba(0,0,0,0.32)",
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
        padding: 24,
        fontFamily,
        color: "#1B1B1B",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 52, lineHeight: 1.05, fontWeight: 700 }}>
        Big day ahead.
      </div>
      <div
        style={{
          fontSize: 64,
          lineHeight: 1.05,
          fontWeight: 700,
          marginTop: 4,
        }}
      >
        Let it rip.
      </div>
    </div>
  </div>
);
