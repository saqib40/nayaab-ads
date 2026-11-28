import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import { AppleText, CanvasStage } from '../components/CanvasStage';
import {
  COLORS,
  FPS,
  WIDTH,
  HEIGHT,
  createRng,
  easeInCubic,
  easeInOutQuart,
  easeInOutSine,
  easeOutCubic,
  easeOutQuart,
  lerp,
  prog,
} from '../theme';

const CX = WIDTH / 2;
const CY = HEIGHT / 2;
const ANCHOR_Y = 675;

/**
 * 29.0s - 41.75s:
 * - 29.0s - 31.6s: "Fourteen million people live here." (3D camera fly-through bokeh)
 * - 31.6s - 35.4s: "Four are staring at the ceiling" (4 lit pulsing windows + rays from anchor)
 * - 35.4s - 38.0s: "two blocks away." (crowd fades, 4 nodes retract smoothly to anchor dot)
 * - 38.0s - 39.9s: "No infinite scroll." (vertical stack of scroll bars snaps into 1 hairline!)
 * - 39.9s - 41.75s: "No bios." (pie-slice dark circle expands exponentially to swallow screen!)
 */
export const Act5FourteenMillion: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;

  const crowdDots = useMemo(() => {
    const rng = createRng(5077);
    return Array.from({ length: 88 }, (_, i) => {
      const isHighlighted = i < 4;
      const targetX = isHighlighted
        ? [-290, -100, 110, 295][i] + (rng() - 0.5) * 28
        : (rng() - 0.5) * 1420;
      const targetY = isHighlighted ? 175 + rng() * 125 : 40 + rng() * 430;
      const zDepth = isHighlighted ? 1.0 : 0.45 + rng() * 1.4;
      const baseR = isHighlighted ? 11.5 : 6 + rng() * 14;
      const blur = isHighlighted
        ? 0
        : zDepth < 0.72
          ? 12 + (0.72 - zDepth) * 24
          : zDepth < 1.05
            ? 2 + rng() * 4
            : 0;
      return {
        targetX: CX + targetX,
        targetY,
        zDepth,
        r: baseR / Math.pow(zDepth, 0.7),
        blur,
        alpha: isHighlighted ? 0.95 : 0.24 + rng() * 0.56,
        driftX: (rng() - 0.5) * 35,
        driftY: -18 - rng() * 40,
        enterDelay: rng() * 1.5,
        pulsePhase: rng() * Math.PI * 2,
        hasRay: isHighlighted || i < 42,
        isHighlighted,
      };
    });
  }, []);

  const crowdPhase = sec < 38.05;
  const anchorIn = easeOutCubic(prog(frame, 31.5, 32.15));
  const anchorToLineY = lerp(
    ANCHOR_Y,
    468,
    easeInOutQuart(prog(frame, 37.65, 38.25)),
  );
  const crowdFadeOut = 1 - easeInOutSine(prog(frame, 35.1, 36.15));
  const raysExtend = easeOutQuart(prog(frame, 33.1, 35.0));
  const raysRetract = easeInCubic(prog(frame, 36.5, 37.8));
  const rayProgress = raysExtend * (1 - raysRetract);

  const dollyP = easeOutQuart(prog(frame, 29.6, 33.4));

  // "No infinite scroll." vertical feed stack collapsing into 1 hairline (38.0s -> 39.9s)
  const scrollVisible = sec >= 37.85 && sec < 40.0;
  const scrollCollapse = easeInOutQuart(prog(frame, 38.1, 38.95));
  const lineTilt = lerp(0, 32, easeInOutQuart(prog(frame, 39.25, 39.85)));
  const lineShrink = 1 - easeInCubic(prog(frame, 39.6, 39.95));

  // "No endless DMs." pie-slice closing dark circle -> expands to full screen (39.9s -> 41.75s)
  const bioVisible = sec >= 39.88;
  const bioPop = easeOutQuart(prog(frame, 39.9, 40.35));
  const bioExpand = easeInOutQuart(prog(frame, 40.95, 41.75));
  const bioRadius = lerp(195 * bioPop, 1200, bioExpand);
  const bioTextOp =
    easeOutCubic(prog(frame, 40.0, 40.3)) *
    (1 - easeOutCubic(prog(frame, 40.9, 41.2)));

  const wedgeClose = easeOutCubic(prog(frame, 39.9, 40.45));
  const wedgeAngle = lerp(34, 0, wedgeClose);

  const getDotPos = (d: (typeof crowdDots)[number]) => {
    const driftT = prog(frame, 29.6, 37.3);
    const perspScale = lerp(0.55, 1.0, dollyP) / (0.75 + 0.25 * d.zDepth);
    return {
      x: CX + (d.targetX - CX) * perspScale + d.driftX * driftT,
      y: 270 + (d.targetY - 270) * perspScale + d.driftY * driftT,
    };
  };

  return (
    <CanvasStage mode="light">
      {crowdPhase && (
        <div style={{ position: 'absolute', inset: 0 }}>
          {crowdDots.map((d, i) => {
            const appearT = easeOutCubic(
              prog(frame, 29.5 + d.enterDelay, 30.4 + d.enterDelay),
            );
            const alphaScale = d.isHighlighted
              ? 1 - raysRetract
              : crowdFadeOut;
            const op = d.alpha * appearT * alphaScale;
            if (op <= 0.005) return null;

            const { x, y } = getDotPos(d);
            const rCur = d.r * lerp(0.65, 1.05, dollyP);
            // Warm lit-window halo pulse on the 4 chosen nodes
            const pulseRing =
              d.isHighlighted && sec >= 31.6
                ? 1 + 0.25 * Math.sin(sec * 5 + d.pulsePhase)
                : 1;

            return (
              <React.Fragment key={i}>
                {d.isHighlighted && sec >= 31.6 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: x - rCur * 2.1 * pulseRing,
                      top: y - rCur * 2.1 * pulseRing,
                      width: rCur * 4.2 * pulseRing,
                      height: rCur * 4.2 * pulseRing,
                      borderRadius: '50%',
                      border: `1.5px solid ${COLORS.darkInk}`,
                      opacity: op * 0.28,
                    }}
                  />
                )}
                <div
                  style={{
                    position: 'absolute',
                    left: x - rCur,
                    top: y - rCur,
                    width: rCur * 2,
                    height: rCur * 2,
                    borderRadius: '50%',
                    backgroundColor: COLORS.darkInk,
                    opacity: op,
                    filter: d.blur > 0 ? `blur(${d.blur}px)` : undefined,
                  }}
                />
              </React.Fragment>
            );
          })}
        </div>
      )}

      <svg
        width={WIDTH}
        height={HEIGHT}
        style={{ position: 'absolute', inset: 0 }}
      >
        {crowdPhase && rayProgress > 0.005 && (
          <g>
            {crowdDots.map((d, i) => {
              if (!d.hasRay) return null;
              const { x: tx, y: ty } = getDotPos(d);
              const lineAlpha = d.isHighlighted
                ? 0.58 * (1 - raysRetract * 0.8)
                : 0.26 * crowdFadeOut;
              if (lineAlpha <= 0.005) return null;

              return (
                <line
                  key={i}
                  x1={CX}
                  y1={ANCHOR_Y}
                  x2={lerp(CX, tx, rayProgress)}
                  y2={lerp(ANCHOR_Y, ty, rayProgress)}
                  stroke={COLORS.darkInk}
                  strokeWidth={d.isHighlighted ? 1.7 : 0.9}
                  opacity={lineAlpha}
                />
              );
            })}
          </g>
        )}

        {sec >= 31.5 && sec < 38.05 && (
          <circle
            cx={CX}
            cy={anchorToLineY}
            r={lerp(11.5, 4, prog(frame, 37.65, 38.05)) * anchorIn}
            fill={COLORS.darkInk}
            opacity={anchorIn}
          />
        )}

        {/* "No infinite scroll." vertical feed bars snapping into 1 hairline */}
        {scrollVisible && (
          <g transform={`rotate(${lineTilt} ${CX} 468)`}>
            {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((slot) => {
              const offsetY = slot * 24 * (1 - scrollCollapse);
              const barOp =
                slot === 0
                  ? 1
                  : (1 - scrollCollapse) * 0.42;
              if (barOp <= 0.01) return null;
              const halfW =
                slot === 0
                  ? lerp(100, 125, scrollCollapse) * lineShrink
                  : 100 * (1 - scrollCollapse * 0.5);
              return (
                <line
                  key={slot}
                  x1={CX - halfW}
                  y1={468 + offsetY}
                  x2={CX + halfW}
                  y2={468 + offsetY}
                  stroke={COLORS.darkInk}
                  strokeWidth={slot === 0 ? 1.8 : 1.2}
                  opacity={barOp}
                />
              );
            })}
          </g>
        )}
      </svg>

      <AppleText
        text="Fourteen million people live here."
        mode="light"
        startSec={29.1}
        fadeInSec={0.42}
        wordStaggerSec={0.1}
        endSec={31.55}
        fadeOutSec={0.3}
        x={220}
        y={685}
        align="left"
      />

      <AppleText
        text="Four are staring at the ceiling"
        mode="light"
        startSec={31.7}
        fadeInSec={0.42}
        wordStaggerSec={0.1}
        endSec={35.35}
        fadeOutSec={0.3}
        y={805}
      />
      <AppleText
        text="two blocks away."
        mode="light"
        startSec={35.45}
        fadeInSec={0.38}
        wordStaggerSec={0.12}
        endSec={37.9}
        fadeOutSec={0.28}
        y={805}
      />

      <AppleText
        text="No infinite scroll."
        mode="light"
        startSec={38.0}
        fadeInSec={0.35}
        wordStaggerSec={0.09}
        endSec={39.85}
        fadeOutSec={0.25}
        y={560}
      />

      {bioVisible && (
        <div
          style={{
            position: 'absolute',
            left: CX,
            top: CY,
            width: bioRadius * 2,
            height: bioRadius * 2,
            borderRadius: '50%',
            background: `radial-gradient(ellipse 75% 75% at 50% 50%, ${COLORS.darkCenter} 0%, ${COLORS.darkEdge} 100%)`,
            transform: 'translate(-50%, -50%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: COLORS.lightInk,
            fontSize: 38,
            fontWeight: 400,
            letterSpacing: '-0.02em',
            overflow: 'hidden',
          }}
        >
          {wedgeAngle > 0.5 && (
            <svg
              width={bioRadius * 2}
              height={bioRadius * 2}
              viewBox="-100 -100 200 200"
              style={{ position: 'absolute', inset: 0 }}
            >
              <path
                d={`M 0,0 L ${Math.sin((-wedgeAngle * Math.PI) / 180) * 110},${-Math.cos((-wedgeAngle * Math.PI) / 180) * 110} A 110,110 0 0,1 ${Math.sin((wedgeAngle * Math.PI) / 180) * 110},${-Math.cos((wedgeAngle * Math.PI) / 180) * 110} Z`}
                fill={COLORS.lightCenter}
              />
            </svg>
          )}
          {bioTextOp > 0.005 && (
            <span
              style={{
                position: 'relative',
                opacity: bioTextOp,
                whiteSpace: 'nowrap',
              }}
            >
              No endless DMs.
            </span>
          )}
        </div>
      )}
    </CanvasStage>
  );
};
