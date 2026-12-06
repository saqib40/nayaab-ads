import {loadFont as loadJetBrainsMono} from "@remotion/google-fonts/JetBrainsMono";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

const {fontFamily: jetbrainsMono} = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

export type FullBleedClipProps = {
  clipFile: string;
  durationInFrames: number;
  zoomFrom?: number;
  zoomTo?: number;
  playbackRate?: number;
  filter?: string;
  stepIntervalFrames?: number;
};

export const FullBleedClip = ({
  clipFile,
  durationInFrames,
  zoomFrom = 1.0,
  zoomTo = 1.04,
  playbackRate = 1,
  filter = "contrast(1.06) brightness(0.88)",
  stepIntervalFrames,
}: FullBleedClipProps) => {
  const frame = useCurrentFrame();
  const eff = stepIntervalFrames
    ? Math.floor(frame / stepIntervalFrames) * stepIntervalFrames
    : frame;
  const scale = interpolate(eff, [0, Math.max(1, durationInFrames - 1)], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#050507", overflow: "hidden"}}>
      <OffthreadVideo
        src={staticFile(clipFile)}
        muted
        playbackRate={playbackRate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
          filter,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 52%, rgba(0,0,0,0.58) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Scene 01: Opens on raw reference footage, pulls back to reveal Bayaan's analyzed contact sheet. */
export const ContactSheetRevealScene = ({durationInFrames}: {durationInFrames: number}) => {
  const frame = useCurrentFrame();
  const sheetOpacity = interpolate(frame, [42, 60], [0, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sheetScale = interpolate(frame, [42, durationInFrames - 1], [1.18, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const refOpacity = interpolate(frame, [42, 62], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#050507", overflow: "hidden"}}>
      <div style={{position: "absolute", inset: 0, opacity: refOpacity}}>
        <FullBleedClip
          clipFile="bayaan-v2-clips/v2_ref_open.mp4"
          durationInFrames={durationInFrames}
          zoomFrom={1.0}
          zoomTo={1.05}
          filter="grayscale(0.65) contrast(1.08) brightness(0.76)"
        />
      </div>

      {/* Bayaan contact-sheet scan reveal */}
      <AbsoluteFill
        style={{
          opacity: sheetOpacity,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#050507",
        }}
      >
        <Img
          src={staticFile("bayaan-v2-assets/contact-sheet.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${sheetScale})`,
            filter: "contrast(1.08) brightness(0.72) saturate(0.75)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.82) 100%)",
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Scene 03: Side-by-side split showing Reference (left) vs Remotion Recreation (right). */
export const SplitCompareScene = ({durationInFrames}: {durationInFrames: number}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#050507", flexDirection: "row"}}>
      <div style={{width: 960, height: 1080, overflow: "hidden", position: "relative"}}>
        <OffthreadVideo
          src={staticFile("bayaan-v2-clips/v2_split_ref.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale})`,
            filter: "grayscale(0.55) contrast(1.05) brightness(0.72)",
          }}
        />
        {/* Subtle diff-strip texture along top edge */}
        <Img
          src={staticFile("bayaan-v2-assets/diff-strip.jpg")}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 110,
            objectFit: "cover",
            opacity: 0.38,
            mixBlendMode: "screen",
          }}
        />
      </div>

      {/* Crisp crimson seam */}
      <div
        style={{
          position: "absolute",
          left: 959,
          top: 0,
          bottom: 0,
          width: 2,
          backgroundColor: "rgba(244, 100, 85, 0.75)",
          zIndex: 2,
        }}
      />

      <div style={{width: 960, height: 1080, overflow: "hidden", position: "relative"}}>
        <OffthreadVideo
          src={staticFile("bayaan-v2-clips/v2_split_sm.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale})`,
            filter: "grayscale(0.88) contrast(1.14) brightness(0.8)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Scene 10a: Bayaan zoom motion-sheet glide + palette swatches (no competing words). */
export const PaletteZoomScene = ({durationInFrames}: {durationInFrames: number}) => {
  const frame = useCurrentFrame();
  const panY = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const swatches = ["#050206", "#1c1a21", "#2c2f3f", "#494859", "#59667e", "#f46455"];

  return (
    <AbsoluteFill style={{backgroundColor: "#050507", overflow: "hidden"}}>
      <Img
        src={staticFile("bayaan-v2-assets/motion-sheet.jpg")}
        style={{
          width: "100%",
          height: "130%",
          objectFit: "cover",
          transform: `translateY(${panY}px) scale(1.06)`,
          filter: "contrast(1.1) brightness(0.62) saturate(0.75)",
        }}
      />
      {/* Pure colour palette blocks (visual only, zero text) */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 14,
          padding: 12,
          borderRadius: 999,
          backgroundColor: "rgba(5, 5, 7, 0.78)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        {swatches.map((hex) => (
          <div
            key={hex}
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              backgroundColor: hex,
              border: "1px solid rgba(255,255,255,0.18)",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Scene 12: 2x2 text-free multi-style showcase grid. */
export const FourUpGridScene = ({durationInFrames}: {durationInFrames: number}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tiles = [
    "bayaan-v2-clips/v2_circle_matrix.mp4",
    "bayaan-v2-clips/v2_droste.mp4",
    "bayaan-v2-clips/v2_particles_dark.mp4",
    "bayaan-v2-clips/v2_sm_red.mp4",
  ];

  return (
    <AbsoluteFill style={{backgroundColor: "#050507", overflow: "hidden"}}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          width: "100%",
          height: "100%",
          gap: 4,
          backgroundColor: "#14141a",
          transform: `scale(${scale})`,
        }}
      >
        {tiles.map((file) => (
          <div key={file} style={{overflow: "hidden", backgroundColor: "#050507"}}>
            <OffthreadVideo
              src={staticFile(file)}
              muted
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

type MatrixTileKind = "circle" | "split-h" | "split-v" | "bowtie" | "half-right" | "half-left";

type MatrixTileTarget = {
  kind: MatrixTileKind;
  color: string;
};

const MATRIX_PALETTE = {
  sand: "#CCC4B5",
  poppy: "#EC463B",
  blue: "#1688F0",
  white: "#F5EFE2",
} as const;

const MATRIX_SPECIALS: Record<string, MatrixTileTarget> = {
  "0,2": {kind: "split-v", color: MATRIX_PALETTE.sand},
  "0,6": {kind: "circle", color: MATRIX_PALETTE.white},
  "0,7": {kind: "circle", color: MATRIX_PALETTE.poppy},
  "1,0": {kind: "circle", color: MATRIX_PALETTE.white},
  "1,2": {kind: "split-v", color: MATRIX_PALETTE.sand},
  "1,6": {kind: "circle", color: MATRIX_PALETTE.poppy},
  "2,0": {kind: "circle", color: MATRIX_PALETTE.poppy},
  "2,2": {kind: "split-v", color: MATRIX_PALETTE.sand},
  "2,3": {kind: "circle", color: MATRIX_PALETTE.blue},
  "3,0": {kind: "split-v", color: MATRIX_PALETTE.sand},
  "3,2": {kind: "circle", color: MATRIX_PALETTE.poppy},
  "3,4": {kind: "half-right", color: MATRIX_PALETTE.white},
  "3,5": {kind: "circle", color: MATRIX_PALETTE.sand},
  "3,6": {kind: "bowtie", color: MATRIX_PALETTE.white},
  "4,6": {kind: "circle", color: MATRIX_PALETTE.white},
  "5,0": {kind: "half-left", color: MATRIX_PALETTE.poppy},
  "5,2": {kind: "split-h", color: MATRIX_PALETTE.sand},
  "5,3": {kind: "circle", color: MATRIX_PALETTE.white},
  "5,4": {kind: "circle", color: MATRIX_PALETTE.poppy},
  "5,5": {kind: "split-v", color: MATRIX_PALETTE.sand},
  "5,7": {kind: "circle", color: MATRIX_PALETTE.blue},
  "6,0": {kind: "circle", color: MATRIX_PALETTE.blue},
  "6,2": {kind: "split-h", color: MATRIX_PALETTE.poppy},
  "6,7": {kind: "circle", color: MATRIX_PALETTE.poppy},
  "7,3": {kind: "circle", color: MATRIX_PALETTE.blue},
  "7,4": {kind: "bowtie", color: MATRIX_PALETTE.sand},
  "7,6": {kind: "half-right", color: MATRIX_PALETTE.poppy},
  "7,7": {kind: "circle", color: MATRIX_PALETTE.white},
};

/** Scene 07: Crisp text-free 8x8 diagonal circle-matrix ripple + morphing half-discs. */
export const CircleMatrixScene = ({durationInFrames}: {durationInFrames: number}) => {
  const frame = useCurrentFrame();
  const maxFrame = Math.max(1, durationInFrames - 1);

  const cameraScale = interpolate(frame, [0, maxFrame], [0.97, 1.04], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const topRightDrop = interpolate(frame, [0, 8], [-58, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Sweeps diagonally from top-right (0,7) to bottom-left (7,0) across active scene duration
  const waveFront = interpolate(frame, [2, Math.round(maxFrame * 0.72)], [-0.5, 18.5], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Secondary gentle shutter motion keeps the resolved pattern alive to the final frame
  const shutterWave = interpolate(frame, [Math.round(maxFrame * 0.55), maxFrame], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tileSize = 90;
  const radius = tileSize / 2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050507",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 56,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: tileSize * 8,
          height: tileSize * 8,
          display: "grid",
          gridTemplateColumns: `repeat(8, ${tileSize}px)`,
          gridTemplateRows: `repeat(8, ${tileSize}px)`,
          transform: `scale(${cameraScale})`,
        }}
      >
        {Array.from({length: 64}).map((_, idx) => {
          const row = Math.floor(idx / 8);
          const col = idx % 8;
          const diag = row + (7 - col);
          const delta = waveFront - diag;
          const target = MATRIX_SPECIALS[`${row},${col}`] ?? {
            kind: "circle" as const,
            color: MATRIX_PALETTE.sand,
          };

          let fillColor: string = MATRIX_PALETTE.sand;
          if (row === 0 && col === 7) {
            fillColor = MATRIX_PALETTE.poppy;
          } else if (delta >= 0 && delta < 1.9) {
            fillColor = MATRIX_PALETTE.poppy;
          } else if (delta >= 1.9 && delta < 3.7) {
            fillColor = MATRIX_PALETTE.blue;
          } else if (delta >= 3.7) {
            fillColor = target.color;
          }

          const settleT = Math.max(0, Math.min(1, (delta - 3.0) / 1.4));
          const dropY = row === 0 && col === 7 ? topRightDrop : 0;
          const shutterShift =
            settleT * (0.65 + 0.35 * Math.sin(shutterWave * Math.PI + row * 0.45)) * 7.5;

          return (
            <svg
              key={idx}
              width={tileSize}
              height={tileSize}
              viewBox={`0 0 ${tileSize} ${tileSize}`}
              style={{
                overflow: "visible",
                transform: dropY !== 0 ? `translateY(${dropY}px)` : undefined,
              }}
            >
              {target.kind === "circle" || settleT < 0.12 ? (
                <circle cx={radius} cy={radius} r={radius - 3} fill={fillColor} />
              ) : target.kind === "half-left" ? (
                <path
                  d={`M ${radius},3 A ${radius - 3},${radius - 3} 0 0,0 ${radius},${tileSize - 3} Z`}
                  fill={fillColor}
                />
              ) : target.kind === "half-right" ? (
                <path
                  d={`M ${radius},3 A ${radius - 3},${radius - 3} 0 0,1 ${radius},${tileSize - 3} Z`}
                  fill={fillColor}
                />
              ) : target.kind === "bowtie" ? (
                <>
                  <path
                    d={`M ${3 + (1 - settleT) * 14},3 A ${radius - 3},${radius - 3} 0 0,1 ${
                      3 + (1 - settleT) * 14
                    },${tileSize - 3} Z`}
                    fill={fillColor}
                  />
                  <path
                    d={`M ${tileSize - 3 - (1 - settleT) * 14},3 A ${radius - 3},${radius - 3} 0 0,0 ${
                      tileSize - 3 - (1 - settleT) * 14
                    },${tileSize - 3} Z`}
                    fill={fillColor}
                  />
                </>
              ) : target.kind === "split-h" ? (
                <>
                  <path
                    d={`M ${radius},3 A ${radius - 3},${radius - 3} 0 0,0 ${radius},${tileSize - 3} Z`}
                    fill={fillColor}
                    transform={`translate(${-shutterShift}, 0)`}
                  />
                  <path
                    d={`M ${radius},3 A ${radius - 3},${radius - 3} 0 0,1 ${radius},${tileSize - 3} Z`}
                    fill={fillColor}
                    transform={`translate(${shutterShift}, 0)`}
                  />
                </>
              ) : (
                <>
                  <path
                    d={`M 3,${radius} A ${radius - 3},${radius - 3} 0 0,1 ${tileSize - 3},${radius} Z`}
                    fill={fillColor}
                    transform={`translate(0, ${-shutterShift})`}
                  />
                  <path
                    d={`M 3,${radius} A ${radius - 3},${radius - 3} 0 0,0 ${tileSize - 3},${radius} Z`}
                    fill={fillColor}
                    transform={`translate(0, ${shutterShift})`}
                  />
                </>
              )}
            </svg>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Scene 13: Stadium dims cleanly into quiet 35mm silence, then `npm i bayaan` pulls softly into focus. */
export const MinimalOutroScene = () => {
  const frame = useCurrentFrame();

  // Slow push-in past subtle side-pillar crop on v2_sm_stadium across orchestral swell (30.10..32.13s)
  const stadiumScale = interpolate(frame, [0, 65], [1.12, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Keep solitary stadium silhouette softly visible under "what are you waiting for?" (frames 32..60),
  // dissolving completely right as the track cuts into silence at 32.13s (frame 61).
  const videoOpacity = interpolate(frame, [0, 22, 46, 65], [0.88, 0.72, 0.24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle drifting stardust echo fades in dimly as the room goes dark
  const dustOpacity = interpolate(frame, [58, 86], [0, 0.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Warm crimson-amber spotlight halo blooms into the silence after 32.13s
  const glowOpacity = interpolate(frame, [62, 102], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowBreath = 1 + 0.06 * Math.sin(Math.max(0, frame - 90) * 0.07);

  // Optical focus-pull camera drift (never freezes flat; continuous slow motion through 35.00s)
  const titleVisible = frame >= 63;
  const cameraScale = interpolate(frame, [63, 146], [0.955, 1.022], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Staggered focus-pull: `npm i` settles gently, followed 5 frames later by warm-lit `bayaan`
  const prefixOpacity = interpolate(frame, [64, 88], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const prefixBlur = interpolate(frame, [64, 88], [10, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const prefixY = interpolate(frame, [64, 88], [12, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pkgOpacity = interpolate(frame, [69, 96], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pkgBlur = interpolate(frame, [69, 96], [16, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pkgY = interpolate(frame, [69, 96], [14, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const letterSpread = interpolate(frame, [64, 98], [0.055, 0.008], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Whisper-thin crimson-amber horizon rule drawing softly beneath the title
  const ruleWidth = interpolate(frame, [78, 112], [0, 240], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ruleOpacity = interpolate(frame, [78, 96, 146], [0, 0.72, 0.52], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle 35mm film grain shift matching the rest of the film
  const grainOffsetX = ((frame * 37) % 120) - 60;
  const grainOffsetY = ((frame * 53) % 120) - 60;

  return (
    <AbsoluteFill style={{backgroundColor: "#050507", overflow: "hidden"}}>
      {frame < 66 ? (
        <div style={{position: "absolute", inset: 0, opacity: videoOpacity}}>
          <OffthreadVideo
            src={staticFile("bayaan-v2-clips/v2_sm_stadium.mp4")}
            muted
            playbackRate={0.78}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${stadiumScale})`,
              filter: "grayscale(0.90) contrast(1.14) brightness(0.76) sepia(0.08)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at center, rgba(16,18,26,0.08) 38%, rgba(5,5,7,0.82) 100%)",
            }}
          />
        </div>
      ) : null}

      {/* Soft stardust continuity emerging dimly in the center void */}
      <Sequence from={58} durationInFrames={89}>
        <AbsoluteFill style={{opacity: dustOpacity, pointerEvents: "none"}}>
          <OffthreadVideo
            src={staticFile("bayaan-v2-clips/v2_particles_dark.mp4")}
            muted
            playbackRate={0.82}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "contrast(1.1) brightness(0.85)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at center, rgba(5,5,7,0.18) 25%, rgba(5,5,7,0.92) 78%, rgba(5,5,7,1) 100%)",
            }}
          />
        </AbsoluteFill>
      </Sequence>

      {titleVisible ? (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Breathing warm crimson & amber film spotlight */}
          <div
            style={{
              position: "absolute",
              width: 920,
              height: 300,
              borderRadius: "50%",
              background:
                "radial-gradient(ellipse at center, rgba(244, 100, 85, 0.16) 0%, rgba(245, 193, 102, 0.06) 44%, rgba(5, 5, 7, 0) 74%)",
              opacity: glowOpacity,
              transform: `scale(${glowBreath})`,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 26,
              transform: `scale(${cameraScale})`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                fontFamily: jetbrainsMono,
                fontSize: 82,
                letterSpacing: `${letterSpread}em`,
                lineHeight: 1.08,
                whiteSpace: "pre",
              }}
            >
              <span
                style={{
                  color: "#9a9285",
                  fontWeight: 400,
                  opacity: prefixOpacity,
                  filter: prefixBlur > 0.15 ? `blur(${prefixBlur.toFixed(1)}px)` : undefined,
                  transform: `translateY(${prefixY}px)`,
                  display: "inline-block",
                }}
              >
                {"npm i "}
              </span>
              <span
                style={{
                  color: "#f5efe2",
                  fontWeight: 600,
                  opacity: pkgOpacity,
                  filter: pkgBlur > 0.15 ? `blur(${pkgBlur.toFixed(1)}px)` : undefined,
                  transform: `translateY(${pkgY}px)`,
                  textShadow:
                    "0 0 38px rgba(244, 100, 85, 0.24), 0 6px 28px rgba(0, 0, 0, 0.9)",
                  display: "inline-block",
                }}
              >
                bayaan
              </span>
            </div>

            {/* Subtle 1.5px warm crimson-amber hairline accent */}
            <div
              style={{
                width: ruleWidth,
                height: 1.5,
                opacity: ruleOpacity,
                background:
                  "linear-gradient(90deg, rgba(244,100,85,0) 0%, rgba(244,100,85,0.85) 45%, rgba(245,193,102,0.75) 65%, rgba(244,100,85,0) 100%)",
              }}
            />
          </div>
        </AbsoluteFill>
      ) : null}

      {/* Continuous subtle 35mm film grain */}
      <svg
        width={2160}
        height={1320}
        style={{
          position: "absolute",
          left: grainOffsetX - 60,
          top: grainOffsetY - 60,
          opacity: 0.04,
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      >
        <filter id="bayaanOutroGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={frame % 12} />
        </filter>
        <rect width="100%" height="100%" filter="url(#bayaanOutroGrain)" />
      </svg>
    </AbsoluteFill>
  );
};
