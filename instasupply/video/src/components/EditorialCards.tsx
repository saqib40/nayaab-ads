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
import {theme} from "../theme";
import {MaskReveal, TapeStrip} from "./Starburst";

/**
 * Editorial break #1 (f296–f382, exact 3-beat sync to voice.wav):
 * - Beat A (0–18f):   workshop_tools.jpg -> GARAGE.
 * - Beat B (18–50f):  lumber_warehouse.jpg -> MONEY.
 * - Beat C (50–86f):  lumber_warehouse.jpg -> TAKING UP SPACE.
 */
export const GarageDeadStockCard = () => {
  const frame = useCurrentFrame();

  const beat: "garage" | "money" | "space" =
    frame < 18 ? "garage" : frame < 50 ? "money" : "space";

  const imgScale =
    beat === "garage"
      ? interpolate(frame, [0, 18], [1.04, 1.12], {extrapolateRight: "clamp"})
      : beat === "money"
      ? interpolate(frame, [18, 50], [1.06, 1.14], {extrapolateRight: "clamp"})
      : interpolate(frame, [50, 86], [1.14, 1.24], {extrapolateRight: "clamp"});

  return (
    <AbsoluteFill style={{backgroundColor: theme.black, overflow: "hidden"}}>
      <Img
        src={staticFile(beat === "garage" ? "broll/workshop_tools.jpg" : "broll/lumber_warehouse.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${imgScale})`,
          filter: "contrast(1.12) saturate(0.72) brightness(0.50)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0.46) 0%, rgba(10,10,10,0.62) 50%, rgba(10,10,10,0.86) 100%)",
        }}
      />

      <AbsoluteFill style={{justifyContent: "center", alignItems: "center", padding: "0 64px"}}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 22}}>
          {beat === "garage" ? (
            <>
              <MaskReveal duration={10}>
                <TapeStrip bg={theme.white} color={theme.black} size={34} font="mono">
                  GO LOOK IN YOUR
                </TapeStrip>
              </MaskReveal>
              <MaskReveal duration={11}>
                <span
                  style={{
                    fontFamily: theme.display,
                    fontWeight: 900,
                    fontSize: 214,
                    lineHeight: 0.88,
                    letterSpacing: "-0.02em",
                    color: theme.white,
                    textShadow: "0 18px 50px rgba(0,0,0,0.82)",
                    display: "block",
                  }}
                >
                  GARAGE.
                </span>
              </MaskReveal>
            </>
          ) : null}

          {beat === "money" ? (
            <>
              <MaskReveal delay={18} duration={11}>
                <span
                  style={{
                    fontFamily: theme.display,
                    fontWeight: 900,
                    fontSize: 224,
                    lineHeight: 0.88,
                    letterSpacing: "-0.02em",
                    color: theme.white,
                    textShadow: "0 18px 50px rgba(0,0,0,0.82)",
                    display: "block",
                  }}
                >
                  MONEY.
                </span>
              </MaskReveal>
              <MaskReveal delay={23} duration={10}>
                <TapeStrip bg={theme.loss} color={theme.white} size={42} font="serifItalic">
                  just sitting idle
                </TapeStrip>
              </MaskReveal>
            </>
          ) : null}

          {beat === "space" ? (
            <>
              <MaskReveal delay={50} duration={10}>
                <TapeStrip bg={theme.white} color={theme.black} size={32} font="mono">
                  EXTRA STOCK
                </TapeStrip>
              </MaskReveal>
              <MaskReveal delay={50} duration={11}>
                <span
                  style={{
                    fontFamily: theme.display,
                    fontWeight: 900,
                    fontSize: 168,
                    lineHeight: 0.9,
                    letterSpacing: "-0.02em",
                    color: theme.white,
                    textAlign: "center",
                    textShadow: "0 18px 50px rgba(0,0,0,0.82)",
                    display: "block",
                  }}
                >
                  TAKING UP
                  <br />
                  SPACE.
                </span>
              </MaskReveal>
            </>
          ) : null}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Editorial break #2 (f525–f619): Real warehouse aisle B-roll
 * Thin architectural dash between DM Serif Display 2 — 3 + clean 0° bars.
 */
export const SupplierMapCard = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const imgScale = interpolate(frame, [0, 94], [1.04, 1.18], {extrapolateRight: "clamp"});

  const dots = [
    {x: 160, y: 420}, {x: 890, y: 380}, {x: 240, y: 1280}, {x: 840, y: 1180},
    {x: 140, y: 780}, {x: 920, y: 760}, {x: 340, y: 300}, {x: 740, y: 1420},
    {x: 680, y: 330}, {x: 280, y: 1480},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: theme.black, overflow: "hidden"}}>
      <Img
        src={staticFile("broll/warehouse_aisle.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${imgScale})`,
          filter: "contrast(1.1) saturate(0.72) brightness(0.48)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 52%, rgba(10,10,10,0.28) 0%, rgba(10,10,10,0.84) 100%)",
        }}
      />

      {dots.map((d, i) => {
        const dotP = spring({frame: frame - (10 + i * 3), fps, config: {damping: 14, stiffness: 240}});
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: d.x,
              top: d.y,
              width: 16,
              height: 16,
              borderRadius: "50%",
              backgroundColor: theme.greenBright,
              boxShadow: `0 0 22px ${theme.greenBright}`,
              transform: `scale(${dotP})`,
              opacity: dotP * 0.85,
            }}
          />
        );
      })}

      <AbsoluteFill style={{justifyContent: "center", alignItems: "center", padding: "0 60px"}}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 18}}>
          <MaskReveal duration={11}>
            <span
              style={{
                fontFamily: theme.serifItalic,
                fontSize: 82,
                color: theme.white,
                lineHeight: 1.0,
                textShadow: "0 8px 28px rgba(0,0,0,0.72)",
                display: "block",
              }}
            >
              settling for
            </span>
          </MaskReveal>

          <MaskReveal delay={4} duration={12}>
            <div style={{display: "inline-flex", alignItems: "center", gap: 26}}>
              <span
                style={{
                  fontFamily: theme.serifItalic,
                  fontVariantNumeric: "lining-nums tabular-nums",
                  fontSize: 256,
                  color: theme.white,
                  lineHeight: 0.86,
                  textShadow: "0 16px 48px rgba(0,0,0,0.85)",
                }}
              >
                2
              </span>
              {/* Crisp thin architectural hairline dash replacing chunky serif hyphen */}
              <div
                style={{
                  width: 52,
                  height: 7,
                  backgroundColor: "rgba(255,255,255,0.85)",
                  borderRadius: 2,
                  transform: "translateY(8px)",
                }}
              />
              <span
                style={{
                  fontFamily: theme.serifItalic,
                  fontVariantNumeric: "lining-nums tabular-nums",
                  fontSize: 256,
                  color: theme.white,
                  lineHeight: 0.86,
                  textShadow: "0 16px 48px rgba(0,0,0,0.85)",
                }}
              >
                3
              </span>
            </div>
          </MaskReveal>

          <MaskReveal delay={10} duration={11} style={{marginTop: 8}}>
            <TapeStrip bg={theme.white} color={theme.black} size={46} font="display">
              SUPPLIERS THEY KNOW
            </TapeStrip>
          </MaskReveal>

          <MaskReveal delay={16} duration={11}>
            <TapeStrip bg={theme.black} color={theme.greenBright} size={22} font="mono">
              ● MISSES LOCAL STOCK
            </TapeStrip>
          </MaskReveal>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Editorial break #3 (f710–f782): REAL moving truck-driving POV video
 * Crisp Barlow Condensed 900 + straight 0° monochrome bars.
 */
export const TwoWagesCard = () => (
  <AbsoluteFill style={{backgroundColor: theme.black, overflow: "hidden"}}>
    <OffthreadVideo
      src={staticFile("broll/truck_drive.mp4")}
      muted
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "contrast(1.12) saturate(0.85) brightness(0.56)",
      }}
    />
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(to bottom, rgba(10,10,10,0.48) 0%, rgba(10,10,10,0.52) 48%, rgba(10,10,10,0.86) 100%)",
      }}
    />

    <AbsoluteFill style={{justifyContent: "center", alignItems: "center", padding: "0 56px"}}>
      <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 24}}>
        <MaskReveal delay={4} duration={10}>
          <div style={{display: "flex", gap: 18, alignItems: "center"}}>
            <TapeStrip bg={theme.white} color={theme.black} size={32} font="mono">
              DRIVER
            </TapeStrip>
            <span style={{fontFamily: theme.serifItalic, fontSize: 54, color: theme.white}}>+</span>
            <TapeStrip bg={theme.white} color={theme.black} size={32} font="mono">
              HELPER
            </TapeStrip>
          </div>
        </MaskReveal>

        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 10}}>
          <MaskReveal delay={6} duration={12}>
            <span
              style={{
                fontFamily: theme.display,
                fontWeight: 900,
                fontSize: 276,
                lineHeight: 0.84,
                letterSpacing: "-0.02em",
                color: theme.loss,
                textShadow: "0 18px 54px rgba(0,0,0,0.85)",
                display: "block",
              }}
            >
              2×
            </span>
          </MaskReveal>
          <MaskReveal delay={10} duration={11}>
            <span
              style={{
                fontFamily: theme.display,
                fontWeight: 900,
                fontSize: 138,
                lineHeight: 0.9,
                letterSpacing: "-0.015em",
                color: theme.white,
                textShadow: "0 14px 40px rgba(0,0,0,0.85)",
                display: "block",
              }}
            >
              PAYROLL
            </span>
          </MaskReveal>
        </div>

        <MaskReveal delay={16} duration={11}>
          <TapeStrip bg={theme.black} color={theme.white} size={36} font="serifItalic">
            just to drive to the store.
          </TapeStrip>
        </MaskReveal>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

/**
 * Editorial payoff (f793–f832, 39f): "1 APP. fixes all three."
 * Pure straight 0° architectural bars checking off in official InstaSupply green #167A4A.
 */
export const OneAppResolveCard = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const items = [
    {num: "03", label: "No extra dead stock"},
    {num: "02", label: "Local suppliers on demand"},
    {num: "01", label: "Zero wasted supply runs"},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: theme.warmPaper, justifyContent: "center", alignItems: "center", padding: "0 64px"}}>
      <div style={{width: "100%", maxWidth: 920, display: "flex", flexDirection: "column", gap: 36}}>
        <div>
          <MaskReveal duration={11}>
            <div style={{display: "flex", alignItems: "baseline", gap: 18}}>
              <span
                style={{
                  fontFamily: theme.serifItalic,
                  fontVariantNumeric: "lining-nums tabular-nums",
                  fontSize: 214,
                  color: theme.black,
                  lineHeight: 0.84,
                }}
              >
                1
              </span>
              <span
                style={{
                  fontFamily: theme.display,
                  fontWeight: 900,
                  fontSize: 184,
                  letterSpacing: "-0.02em",
                  color: theme.black,
                  lineHeight: 0.88,
                }}
              >
                APP.
              </span>
            </div>
          </MaskReveal>
          <MaskReveal delay={5} duration={10} style={{marginTop: 8}}>
            <div
              style={{
                fontFamily: theme.serifItalic,
                fontSize: 68,
                color: theme.green,
                lineHeight: 1.05,
              }}
            >
              fixes all three.
            </div>
          </MaskReveal>
        </div>

        <div style={{display: "flex", flexDirection: "column", gap: 16}}>
          {items.map((item, idx) => {
            const p = spring({frame: frame - (4 + idx * 5), fps, config: {damping: 20, stiffness: 320}});
            return (
              <div
                key={item.num}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "24px 32px",
                  borderRadius: 6,
                  backgroundColor: theme.black,
                  color: theme.white,
                  transform: `translateY(${(1 - p) * 26}px)`,
                  opacity: p,
                  boxShadow: "0 12px 28px rgba(0,0,0,0.16)",
                }}
              >
                <div style={{display: "flex", alignItems: "baseline", gap: 24}}>
                  <span
                    style={{
                      fontFamily: theme.mono,
                      fontSize: 28,
                      color: theme.inkMuted,
                      fontWeight: 700,
                    }}
                  >
                    {item.num}
                  </span>
                  <span style={{fontFamily: theme.sans, fontSize: 38, fontWeight: 700, letterSpacing: "-0.02em"}}>
                    {item.label}
                  </span>
                </div>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    backgroundColor: theme.green,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `scale(${p})`,
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12.5 L10 17.5 L19 7" stroke={theme.white} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
