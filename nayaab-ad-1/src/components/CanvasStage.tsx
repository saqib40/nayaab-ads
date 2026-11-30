import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import {
  COLORS,
  FONT_FAMILY,
  clamp01,
  easeInOutSine,
  easeOutCubic,
  easeOutQuart,
  lerp,
  prog,
} from '../theme';

export type StageMode = 'light' | 'dark';

export const CanvasStage: React.FC<{
  mode: StageMode;
  transparent?: boolean;
  children: React.ReactNode;
}> = ({ mode, transparent = false, children }) => {
  const background = transparent
    ? 'transparent'
    : mode === 'light'
      ? `radial-gradient(ellipse 75% 75% at 50% 50%, ${COLORS.lightCenter} 0%, ${COLORS.lightEdge} 100%)`
      : `radial-gradient(ellipse 75% 75% at 50% 50%, ${COLORS.darkCenter} 0%, ${COLORS.darkEdge} 100%)`;

  return (
    <AbsoluteFill
      style={{
        background,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Kinetic Apple-style typography (48px Source Sans 3):
 * Soft upward settle + subtle micro-deblur + continuous camera breathing.
 */
export const AppleText: React.FC<{
  text: string;
  mode: StageMode;
  startSec: number;
  fadeInSec?: number;
  wordStaggerSec?: number;
  endSec?: number;
  fadeOutSec?: number;
  y?: number;
  x?: number;
  fontSize?: number;
  fontWeight?: number;
  letterSpacing?: string;
  dimPastWords?: boolean;
  align?: 'center' | 'left';
  maxWidth?: number;
  noWrap?: boolean;
  subtleZoom?: boolean;
  settlePx?: number;
  colorOverride?: string;
}> = ({
  text,
  mode,
  startSec,
  fadeInSec = 0.42,
  wordStaggerSec = 0.08,
  endSec,
  fadeOutSec = 0.28,
  y = 540,
  x = 960,
  fontSize = 44,
  fontWeight = 400,
  letterSpacing = '-0.02em',
  dimPastWords = false,
  align = 'center',
  maxWidth = 1760,
  noWrap = true,
  subtleZoom = true,
  settlePx = 7,
  colorOverride,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');
  const ink =
    colorOverride ?? (mode === 'light' ? COLORS.darkInk : COLORS.lightInk);

  const outOpacity =
    endSec !== undefined
      ? 1 - easeInOutSine(prog(frame, endSec - fadeOutSec, endSec))
      : 1;

  if (outOpacity <= 0.001) return null;

  const lifeP =
    endSec !== undefined
      ? prog(frame, startSec, endSec)
      : prog(frame, startSec, startSec + 3);
  const scale = subtleZoom ? lerp(0.99, 1.014, lifeP) : 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform:
          align === 'center'
            ? `translate(-50%, -50%) scale(${scale})`
            : `translate(0, -50%) scale(${scale})`,
        transformOrigin: align === 'center' ? 'center center' : 'left center',
        color: ink,
        fontSize,
        fontWeight,
        letterSpacing,
        lineHeight: 1.25,
        textAlign: align,
        maxWidth,
        whiteSpace: noWrap ? 'nowrap' : 'pre-wrap',
        opacity: outOpacity,
        pointerEvents: 'none',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {words.map((word, idx) => {
        const wStart = startSec + idx * wordStaggerSec;
        const wP = easeOutQuart(prog(frame, wStart, wStart + fadeInSec));
        const ty = lerp(settlePx, 0, wP);
        const blur = lerp(1.6, 0, easeOutCubic(wP));
        let finalOp = wP;
        if (dimPastWords && idx < words.length - 1) {
          const nextPeak = wStart + fadeInSec + 0.35;
          const dimP = prog(frame, nextPeak, nextPeak + 0.7);
          finalOp = wP * (1 - 0.5 * clamp01(dimP));
        }
        return (
          <span
            key={idx}
            style={{
              opacity: finalOp,
              transform: `translateY(${ty.toFixed(2)}px)`,
              filter: blur > 0.08 ? `blur(${blur.toFixed(2)}px)` : undefined,
              display: 'inline-block',
              marginRight: idx < words.length - 1 ? '0.26em' : 0,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
