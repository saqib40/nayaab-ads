import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { AppleText, CanvasStage } from '../components/CanvasStage';
import {
  COLORS,
  FPS,
  WIDTH,
  HEIGHT,
  createRng,
  easeInOutCubic,
  easeInOutQuart,
  easeInOutSine,
  easeOutCubic,
  easeOutExpo,
  easeOutQuart,
  lerp,
  prog,
} from '../theme';

const CX = WIDTH / 2;
const CY = HEIGHT / 2;

/**
 * 41.75s - 56.0s:
 * - 41.75s - 44.2s: "No networking pitches." (shatters into drifting dust)
 * - 44.2s - 46.8s: "Just enough software" glides left + pulsing ring -> blooms over dot-matrix grid
 * - 46.8s - 49.4s: "to get you out of your PG—" -> squeezes & bounces -> "and into a chair\nat Chaayos."
 * - 49.4s - 50.0s: White circle expands exponentially to become the warm Light BG!
 * - 50.0s - 52.8s: "Worst case:" (in musical hush) -> "you overpay for cardamom tea."
 * - 52.8s - 56.0s: Big "Nayaab" + "Real tables in Bengaluru." subheading -> fade to black
 */
export const Act6Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;

  const dust = useMemo(() => {
    const rng = createRng(6019);
    return Array.from({ length: 150 }, () => ({
      x: CX + (rng() - 0.5) * 460,
      y: CY + (rng() - 0.5) * 38,
      vx: (rng() - 0.5) * 110,
      vy: -40 - rng() * 160,
      r: 1.2 + rng() * 2.4,
      alpha: 0.35 + rng() * 0.65,
      delay: rng() * 0.25,
    }));
  }, []);

  const gridDots = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    const cols = 32;
    const rows = 18;
    const dx = WIDTH / cols;
    const dy = HEIGHT / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        pts.push({ x: (c + 0.5) * dx, y: (r + 0.5) * dy });
      }
    }
    return pts;
  }, []);

  const isExpandedToLight = sec >= 50.0;

  if (!isExpandedToLight) {
    const shatterT = prog(frame, 42.65, 44.15);
    const textOpacity15 =
      easeOutCubic(prog(frame, 41.75, 42.05)) *
      (1 - easeOutCubic(prog(frame, 42.6, 42.95)));

    const text16aSlide = lerp(0, -180, easeInOutCubic(prog(frame, 45.45, 46.2)));
    const ringShow = sec >= 44.2 && sec < 46.45;
    const ringIn = easeOutCubic(prog(frame, 44.4, 44.75));
    const echoSplit = easeInOutQuart(prog(frame, 45.15, 45.85));
    const ringFill = easeOutCubic(prog(frame, 45.95, 46.38));

    const bloomShow = sec >= 46.38;
    const bloomExpand = easeOutExpo(prog(frame, 46.38, 46.9));
    const squeezeIn = easeInOutCubic(prog(frame, 47.95, 48.25));
    const bounceOut = easeOutQuart(prog(frame, 48.25, 48.65));
    const finalWhiteExpand = easeInOutQuart(prog(frame, 49.4, 50.0));

    let circleRadius = lerp(18, 445, bloomExpand);
    if (sec >= 47.95 && sec < 48.25) {
      circleRadius = lerp(445, 58, squeezeIn);
    } else if (sec >= 48.25 && sec < 49.4) {
      circleRadius = lerp(58, 210, bounceOut);
    } else if (sec >= 49.4) {
      circleRadius = lerp(210, 1200, finalWhiteExpand);
    }

    const gridAlpha =
      easeOutCubic(prog(frame, 46.42, 46.85)) *
      (1 - easeOutCubic(prog(frame, 47.95, 48.55))) *
      0.32;

    const text16bOp =
      easeOutCubic(prog(frame, 46.65, 47.0)) *
      (1 - easeOutCubic(prog(frame, 47.9, 48.15)));
    const text16cOp =
      easeOutCubic(prog(frame, 48.32, 48.62)) *
      (1 - easeOutCubic(prog(frame, 49.4, 49.75)));

    return (
      <CanvasStage mode="dark">
        {sec < 44.2 && (
          <>
            {textOpacity15 > 0.005 && (
              <div
                style={{
                  position: 'absolute',
                  left: CX,
                  top: CY,
                  transform: 'translate(-50%, -50%)',
                  color: COLORS.lightInk,
                  fontSize: 48,
                  fontWeight: 400,
                  letterSpacing: '-0.012em',
                  whiteSpace: 'nowrap',
                  opacity: textOpacity15,
                }}
              >
                No networking pitches.
              </div>
            )}
            {shatterT > 0.005 && (
              <svg
                width={WIDTH}
                height={HEIGHT}
                style={{ position: 'absolute', inset: 0 }}
              >
                {dust.map((p, idx) => {
                  const pt = easeOutQuart(prog(frame, 42.6 + p.delay, 44.1));
                  const fade = 1 - easeOutCubic(prog(frame, 43.2, 44.1));
                  return (
                    <circle
                      key={idx}
                      cx={p.x + p.vx * pt}
                      cy={p.y + p.vy * pt}
                      r={p.r}
                      fill={COLORS.lightInk}
                      opacity={p.alpha * fade * Math.min(1, pt * 4)}
                    />
                  );
                })}
              </svg>
            )}
          </>
        )}

        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `translateX(${text16aSlide}px)`,
          }}
        >
          <AppleText
            text="Just enough software"
            mode="dark"
            startSec={44.2}
            fadeInSec={0.4}
            wordStaggerSec={0.1}
            endSec={46.3}
            fadeOutSec={0.32}
            x={470}
            y={CY}
            align="left"
          />
        </div>

        {ringShow && (
          <svg
            width={WIDTH}
            height={HEIGHT}
            style={{ position: 'absolute', inset: 0 }}
          >
            <circle
              cx={lerp(1160, CX, echoSplit)}
              cy={CY}
              r={22}
              fill="none"
              stroke={COLORS.lightInk}
              strokeWidth={1.6}
              opacity={ringIn * echoSplit * 0.34}
            />
            <circle
              cx={lerp(1160, CX, easeInOutQuart(prog(frame, 45.6, 46.35)))}
              cy={CY}
              r={lerp(22, 18, ringFill)}
              fill={COLORS.lightInk}
              fillOpacity={ringFill}
              stroke={COLORS.lightInk}
              strokeWidth={1.8}
              opacity={ringIn}
            />
          </svg>
        )}

        {gridAlpha > 0.005 && (
          <svg
            width={WIDTH}
            height={HEIGHT}
            style={{ position: 'absolute', inset: 0, opacity: gridAlpha }}
          >
            {gridDots.map((pt, i) => (
              <circle
                key={i}
                cx={pt.x}
                cy={pt.y}
                r={1.5}
                fill={COLORS.lightInk}
              />
            ))}
          </svg>
        )}

        {bloomShow && (
          <div
            style={{
              position: 'absolute',
              left: CX,
              top: CY,
              width: circleRadius * 2,
              height: circleRadius * 2,
              borderRadius: '50%',
              background: `radial-gradient(ellipse 75% 75% at 50% 50%, ${COLORS.lightCenter} 0%, ${COLORS.lightEdge} 100%)`,
              transform: 'translate(-50%, -50%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: COLORS.darkInk,
              textAlign: 'center',
            }}
          >
            {text16bOp > 0.005 && (
              <span
                style={{
                  position: 'absolute',
                  fontSize: 44,
                  fontWeight: 400,
                  letterSpacing: '-0.012em',
                  opacity: text16bOp,
                  whiteSpace: 'nowrap',
                }}
              >
                to get you out of your PG—
              </span>
            )}
            {text16cOp > 0.005 && (
              <span
                style={{
                  position: 'absolute',
                  fontSize: 38,
                  fontWeight: 400,
                  letterSpacing: '-0.012em',
                  lineHeight: 1.32,
                  opacity: text16cOp,
                  whiteSpace: 'pre-line',
                }}
              >
                {'and into a chair\nat Chaayos.'}
              </span>
            )}
          </div>
        )}
      </CanvasStage>
    );
  }

  // Light Phase (50.0s - 56.0s): Deadpan hush -> "Worst case: you overpay for cardamom tea." -> Big "Nayaab"
  const worstCaseOut = 1 - easeInOutSine(prog(frame, 52.45, 52.78));
  const part1Op = easeOutCubic(prog(frame, 50.05, 50.4)) * worstCaseOut;
  const part2Op = easeOutCubic(prog(frame, 50.95, 51.45)) * worstCaseOut;

  const sigFadeOut = 1 - easeInOutSine(prog(frame, 55.2, 55.9));
  const heroTitleOp = easeOutCubic(prog(frame, 52.85, 53.35)) * sigFadeOut;
  const subTitleOp = easeOutCubic(prog(frame, 53.15, 53.7)) * sigFadeOut;
  const heroScale = lerp(0.985, 1.014, prog(frame, 52.85, 55.8));

  const fadeToBlack = easeInOutCubic(prog(frame, 55.2, 55.95));

  return (
    <CanvasStage mode="light">
      {worstCaseOut > 0.005 && (
        <div
          style={{
            position: 'absolute',
            left: CX,
            top: CY,
            transform: 'translate(-50%, -50%)',
            color: COLORS.darkInk,
            fontSize: 44,
            fontWeight: 400,
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ opacity: part1Op }}>Worst case: </span>
          <span style={{ opacity: part2Op }}>
            you overpay for cardamom tea.
          </span>
        </div>
      )}

      {sigFadeOut > 0.005 && (
        <div
          style={{
            position: 'absolute',
            left: CX,
            top: CY,
            transform: `translate(-50%, -50%) scale(${heroScale})`,
            color: COLORS.darkInk,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              opacity: heroTitleOp,
            }}
          >
            Nayaab
          </div>
          <div
            style={{
              marginTop: 16,
              fontSize: 34,
              fontWeight: 400,
              letterSpacing: '-0.015em',
              color: 'rgba(36, 31, 35, 0.78)',
              opacity: subTitleOp,
              whiteSpace: 'nowrap',
            }}
          >
            Real tables in Bengaluru.
          </div>
        </div>
      )}

      {fadeToBlack > 0.005 && (
        <AbsoluteFill
          style={{ backgroundColor: '#000', opacity: fadeToBlack }}
        />
      )}
    </CanvasStage>
  );
};
