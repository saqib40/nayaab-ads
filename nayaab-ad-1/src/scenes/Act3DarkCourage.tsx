import React, { useMemo } from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AppleText, CanvasStage } from '../components/CanvasStage';
import {
  COLORS,
  FPS,
  WIDTH,
  HEIGHT,
  createRng,
  easeInOutCubic,
  easeInOutSine,
  easeOutCubic,
  easeOutQuart,
  lerp,
  prog,
  s,
} from '../theme';

const CX = WIDTH / 2;
const CY = HEIGHT / 2;

/**
 * 12.62s - 20.1s (Dark Background):
 * - 12.62s - 13.2s: Gentle -14 deg tilted dark horizon rises cleanly from bottom
 * - 13.0s - 14.85s: "Making a friend, though, requires" (soft dark bokeh)
 * - 14.85s - 16.3s: Spring white circle -> "courage."
 * - 16.3s - 18.8s: "Six months of talking only to" -> "delivery riders" (GPS route dot) -> "and LLMs." (blinking cursor)
 * - 18.8s - 20.1s: "Eye contact." (particle burst snapping back to center dot at 20.1s!)
 */
export const Act3DarkCourage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / FPS;

  const bokeh = useMemo(() => {
    const rng = createRng(3011);
    return Array.from({ length: 44 }, () => ({
      x: rng() * WIDTH,
      y: rng() * HEIGHT,
      r: 4 + rng() * 34,
      vx: (rng() - 0.5) * 1.4,
      vy: -0.6 - rng() * 1.1,
      blur: rng() > 0.65 ? 8 + rng() * 14 : rng() > 0.35 ? 2 + rng() * 4 : 0,
      alpha: 0.09 + rng() * 0.5,
    }));
  }, []);

  const sparks = useMemo(() => {
    const rng = createRng(3088);
    return Array.from({ length: 90 }, () => {
      const angle = rng() * Math.PI * 2;
      const dist = 50 + Math.pow(rng(), 0.7) * 420;
      return {
        angle,
        dist,
        r: 1.6 + rng() * 3.5,
        alpha: 0.25 + rng() * 0.72,
      };
    });
  }, []);

  const wipeT = easeInOutCubic(prog(frame, 12.62, 13.2));
  const yLeft = lerp(128, -28, wipeT);
  const yRight = lerp(100, -28, wipeT);
  const clipStyle: React.CSSProperties | undefined =
    wipeT < 1
      ? {
          clipPath: `polygon(0% ${yLeft}%, 100% ${yRight}%, 100% 100%, 0% 100%)`,
        }
      : undefined;

  const bokehOpacity =
    easeInOutSine(prog(frame, 12.75, 13.45)) *
    (1 - easeInOutSine(prog(frame, 15.9, 16.45)));

  const circleSpring = spring({
    frame: Math.max(0, frame - s(14.8)),
    fps,
    config: { damping: 16, stiffness: 170, mass: 0.85 },
  });
  const circleOut = 1 - easeInOutCubic(prog(frame, 16.05, 16.4));
  const circleScale = frame >= s(14.8) ? circleSpring * circleOut : 0;

  // Custom visual metaphors during 16.4s - 18.8s ("delivery riders and LLMs.")
  const gpsProgress = easeInOutSine(prog(frame, 17.2, 18.55));
  const gpsFade =
    easeOutCubic(prog(frame, 17.1, 17.4)) *
    (1 - easeOutCubic(prog(frame, 18.5, 18.8)));

  // Blinking LLM cursor next to "and LLMs."
  const cursorOpacity =
    easeOutCubic(prog(frame, 17.85, 18.1)) *
    (1 - easeOutCubic(prog(frame, 18.55, 18.8))) *
    (Math.floor(sec * 3.5) % 2 === 0 ? 0.9 : 0.2);

  // Beat 8 burst: expands 18.85s -> 19.5s, snaps smoothly back to (CX, 465) by 20.1s!
  const burstOut = easeOutQuart(prog(frame, 18.85, 19.5));
  const gatherIn = easeInOutCubic(prog(frame, 19.5, 20.08));
  const burstEnv = burstOut * (1 - gatherIn);
  const centerDotIn = easeOutCubic(prog(frame, 18.85, 19.05));

  // Quadratic Bezier point for curved GPS delivery route arc above text
  const p0 = { x: 760, y: 455 };
  const p1 = { x: 960, y: 385 };
  const p2 = { x: 1160, y: 455 };
  const t = gpsProgress;
  const gpsX = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x;
  const gpsY = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y;

  return (
    <div style={{ position: 'absolute', inset: 0, ...clipStyle }}>
      <CanvasStage mode="dark">
        {bokehOpacity > 0.005 && (
          <div style={{ position: 'absolute', inset: 0, opacity: bokehOpacity }}>
            {bokeh.map((b, i) => {
              const dt = sec - 12.62;
              const bx =
                ((b.x + dt * b.vx * 32 + WIDTH) % (WIDTH + 100)) - 50;
              const by =
                ((b.y + dt * b.vy * 32 + HEIGHT) % (HEIGHT + 100)) - 50;
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: bx - b.r,
                    top: by - b.r,
                    width: b.r * 2,
                    height: b.r * 2,
                    borderRadius: '50%',
                    backgroundColor: COLORS.lightInk,
                    opacity: b.alpha,
                    filter: b.blur > 0 ? `blur(${b.blur}px)` : undefined,
                  }}
                />
              );
            })}
          </div>
        )}

        <AppleText
          text="Making a friend, though, requires"
          mode="dark"
          startSec={13.05}
          fadeInSec={0.42}
          wordStaggerSec={0.11}
          endSec={14.85}
          fadeOutSec={0.28}
        />

        {circleScale > 0.005 && (
          <div
            style={{
              position: 'absolute',
              left: CX,
              top: CY,
              width: 244,
              height: 244,
              borderRadius: '50%',
              backgroundColor: COLORS.lightInk,
              transform: `translate(-50%, -50%) scale(${circleScale})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: COLORS.darkInk,
              fontSize: 44,
              fontWeight: 400,
              letterSpacing: '-0.012em',
            }}
          >
            courage.
          </div>
        )}

        <AppleText
          text="Six months of talking only to"
          mode="dark"
          startSec={16.35}
          fadeInSec={0.38}
          wordStaggerSec={0.09}
          endSec={17.4}
          fadeOutSec={0.25}
        />

        {/* Custom minimal metaphor: curved dashed delivery route dot */}
        {gpsFade > 0.005 && (
          <svg
            width={WIDTH}
            height={HEIGHT}
            style={{ position: 'absolute', inset: 0, opacity: gpsFade }}
          >
            <path
              d={`M ${p0.x},${p0.y} Q ${p1.x},${p1.y} ${p2.x},${p2.y}`}
              fill="none"
              stroke={COLORS.lightInk}
              strokeWidth={1.5}
              strokeDasharray="6 7"
              opacity={0.35}
            />
            <circle cx={p0.x} cy={p0.y} r={3.5} fill={COLORS.lightInk} opacity={0.45} />
            <circle cx={p2.x} cy={p2.y} r={3.5} fill={COLORS.lightInk} opacity={0.45} />
            <circle cx={gpsX} cy={gpsY} r={6.5} fill={COLORS.lightInk} />
          </svg>
        )}

        <AppleText
          text="delivery riders and LLMs."
          mode="dark"
          startSec={17.35}
          fadeInSec={0.38}
          wordStaggerSec={0.11}
          endSec={18.8}
          fadeOutSec={0.25}
          dimPastWords
        />

        {/* Blinking LLM cursor right after "LLMs." */}
        {cursorOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 1246,
              top: 517,
              width: 3,
              height: 44,
              backgroundColor: COLORS.lightInk,
              opacity: cursorOpacity,
            }}
          />
        )}

        {/* Eye contact particle burst gathering back to center dot */}
        {sec >= 18.8 && (
          <svg
            width={WIDTH}
            height={HEIGHT}
            style={{ position: 'absolute', inset: 0 }}
          >
            <circle
              cx={CX}
              cy={465}
              r={lerp(4, 7.5, gatherIn)}
              fill={COLORS.lightInk}
              opacity={centerDotIn}
            />
            {sparks.map((sp, i) => {
              const r = lerp(4, sp.dist, burstEnv);
              return (
                <circle
                  key={i}
                  cx={CX + Math.cos(sp.angle) * r}
                  cy={465 + Math.sin(sp.angle) * r * 0.72}
                  r={sp.r * (1 - 0.5 * gatherIn)}
                  fill={COLORS.lightInk}
                  opacity={sp.alpha * centerDotIn * (1 - gatherIn * 0.85)}
                />
              );
            })}
          </svg>
        )}
        <AppleText
          text="Eye contact."
          mode="dark"
          startSec={18.85}
          fadeInSec={0.32}
          wordStaggerSec={0.08}
          endSec={20.1}
          fadeOutSec={0.2}
          y={595}
        />
      </CanvasStage>
    </div>
  );
};
