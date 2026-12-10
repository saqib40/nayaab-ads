import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export interface CameraRigProps {
  children: React.ReactNode;
  snapFrom?: number;
  snapFrames?: number;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  tiltDeg?: number;
  handheld?: number; // 0 = off, 1 = subtle, 2 = energetic
  pulseFrames?: number[];
  pulseStrength?: number;
}

/**
 * Reusable 2D virtual camera rig providing easeOutExpo entry snap-zooms,
 * continuous push/pull motion, beat-synced micro-punches, and handheld drift.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  children,
  snapFrom = 1.0,
  snapFrames = 6,
  zoomFrom = 1.0,
  zoomTo = 1.0,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  tiltDeg = 0,
  handheld = 1,
  pulseFrames = [],
  pulseStrength = 0.045,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const snapFactor =
    snapFrom !== 1.0
      ? interpolate(frame, [0, Math.max(1, snapFrames)], [snapFrom, 1.0], {
          easing: Easing.out(Easing.exp),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1.0;

  const baseZoom = interpolate(progress, [0, 1], [zoomFrom, zoomTo]);
  const tx = interpolate(progress, [0, 1], [panXFrom, panXTo]);
  const ty = interpolate(progress, [0, 1], [panYFrom, panYTo]);

  let pulse = 0;
  for (const pf of pulseFrames) {
    if (frame >= pf && frame < pf + 6) {
      pulse += interpolate(frame - pf, [0, 1, 5], [0, pulseStrength, 0], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
  }

  const swayX = handheld > 0 ? Math.sin(frame * 0.19) * 3.5 * handheld : 0;
  const swayY = handheld > 0 ? Math.cos(frame * 0.15) * 2.5 * handheld : 0;
  const swayRot = handheld > 0 ? Math.sin(frame * 0.11) * 0.28 * handheld : 0;

  const totalScale = snapFactor * baseZoom + pulse;

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${tx + swayX}px, ${ty + swayY}px) scale(${totalScale}) rotate(${tiltDeg + swayRot}deg)`,
        transformOrigin: 'center center',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export interface FilmFlashProps {
  startFrame: number;
  endFrame: number;
  tone?: 'magenta-gold' | 'golden-white';
}

/**
 * Film light-leak / exposure burn transition observed in reference Strips A & H.
 */
export const FilmFlashOverlay: React.FC<FilmFlashProps> = ({
  startFrame,
  endFrame,
  tone = 'magenta-gold',
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > endFrame) return null;

  const mid = (startFrame + endFrame) / 2;
  const intensity = interpolate(frame, [startFrame, mid, endFrame], [0, 1, 0], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bg =
    tone === 'magenta-gold'
      ? `radial-gradient(circle at 75% 65%, rgba(255,245,210,${0.95 * intensity}) 0%, rgba(255,140,60,${0.75 * intensity}) 38%, rgba(210,35,95,${0.65 * intensity}) 78%, rgba(0,0,0,0) 100%)`
      : `radial-gradient(circle at 60% 45%, rgba(255,255,245,${0.98 * intensity}) 0%, rgba(255,210,120,${0.85 * intensity}) 48%, rgba(255,115,30,${0.45 * intensity}) 85%, rgba(0,0,0,0) 100%)`;

  return (
    <AbsoluteFill
      style={{
        background: bg,
        mixBlendMode: 'screen',
        pointerEvents: 'none',
      }}
    />
  );
};

/**
 * 3-frame stepped RGB/slice glitch exit observed leaving the blue gradient card (Strip C).
 */
export const PixelGlitchExit: React.FC<{
  children: React.ReactNode;
  triggerFrom: number;
}> = ({children, triggerFrom}) => {
  const frame = useCurrentFrame();
  if (frame < triggerFrom) {
    return <>{children}</>;
  }

  const local = frame - triggerFrom;
  const shiftX = local % 2 === 0 ? 28 : -34;
  const scaleStep = 1 + (local + 1) * 0.04;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          transform: `translateX(${shiftX}px) scale(${scaleStep})`,
          filter: 'contrast(1.4) saturate(1.8) blur(1.5px)',
        }}
      >
        {children}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            'repeating-linear-gradient(0deg, rgba(0,255,200,0.22) 0px, rgba(0,255,200,0.22) 14px, rgba(255,0,120,0.22) 14px, rgba(255,0,120,0.22) 28px)',
          mixBlendMode: 'difference',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

export interface TypewriterLine {
  text: string;
  highlightWord?: string;
  highlightColor?: string;
}

/**
 * Character-by-character typewriter reveal matching Strip A ("syllabus abhi tak...").
 */
export const TypewriterBlock: React.FC<{
  lines: TypewriterLine[];
  startFrame: number;
  charsPerFrame?: number;
  style?: React.CSSProperties;
}> = ({lines, startFrame, charsPerFrame = 1.4, style}) => {
  const frame = useCurrentFrame();
  const visibleChars = Math.max(0, Math.floor((frame - startFrame) * charsPerFrame));

  let remaining = visibleChars;

  return (
    <div style={style}>
      {lines.map((line, i) => {
        const take = Math.min(line.text.length, Math.max(0, remaining));
        remaining -= line.text.length;
        const shown = line.text.slice(0, take);
        if (!shown) return null;

        if (line.highlightWord && shown.includes(line.highlightWord.slice(0, 2))) {
          const idx = line.text.indexOf(line.highlightWord);
          if (idx !== -1 && take > idx) {
            const before = shown.slice(0, idx);
            const hi = shown.slice(idx);
            return (
              <div key={i}>
                {before}
                <span style={{color: line.highlightColor ?? '#FF4E1A'}}>{hi}</span>
              </div>
            );
          }
        }
        return <div key={i}>{shown}</div>;
      })}
    </div>
  );
};

/**
 * Soft horizontal blur-feather + tracking-settle sweep matching Strip E ("THIS IS CRAZY!").
 */
export const BlurSweepText: React.FC<{
  text: string;
  durationFrames?: number;
  style?: React.CSSProperties;
}> = ({text, durationFrames = 14, style}) => {
  const frame = useCurrentFrame();

  const sweep = interpolate(frame, [0, durationFrames], [0, 120], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const tracking = interpolate(frame, [0, durationFrames], [0.04, -0.03], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const blurPx = interpolate(frame, [0, durationFrames], [4, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        ...style,
        letterSpacing: `${tracking}em`,
        filter: `blur(${blurPx}px)`,
        WebkitMaskImage: `linear-gradient(90deg, #000 ${Math.max(0, sweep - 26)}%, transparent ${sweep}%)`,
        maskImage: `linear-gradient(90deg, #000 ${Math.max(0, sweep - 26)}%, transparent ${sweep}%)`,
      }}
    >
      {text}
    </div>
  );
};
