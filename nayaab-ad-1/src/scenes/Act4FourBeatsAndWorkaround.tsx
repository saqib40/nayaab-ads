import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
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
  easeOutQuart,
  lerp,
  prog,
} from '../theme';

const CX = WIDTH / 2;
const ICON_Y = 465;

const circlePath = (cx: number, cy: number, r: number): string =>
  `M ${cx - r},${cy} a ${r},${r} 0 1,0 ${r * 2},0 a ${r},${r} 0 1,0 -${r * 2},0`;

const sparklePath = (cx: number, cy: number, r: number): string => {
  const ir = r * 0.24;
  return `M ${cx},${cy - r} Q ${cx + ir * 0.3},${cy - ir * 0.3} ${cx + r},${cy} Q ${cx + ir * 0.3},${cy + ir * 0.3} ${cx},${cy + r} Q ${cx - ir * 0.3},${cy + ir * 0.3} ${cx - r},${cy} Q ${cx - ir * 0.3},${cy - ir * 0.3} ${cx},${cy - r} Z`;
};

/**
 * 20.1s - 29.0s (Light Background):
 * - 20.1s - 21.5s: "Small talk." (jittering dot cloud)
 * - 21.5s - 22.9s: "Split bills." (XOR hollow Venn overlap)
 * - 22.9s - 24.4s: "Mild panic." (rotating connected barbell)
 * - 24.4s - 26.8s: "So we built a workaround."
 * - 26.8s - 29.0s: "Not with AI." (AI 4-point sparkle collapses cleanly into one honest solid dot!)
 */
export const Act4FourBeatsAndWorkaround: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;

  const swarmDots = useMemo(() => {
    const rng = createRng(4012);
    return Array.from({ length: 36 }, (_, i) => {
      const angle = (i / 36) * Math.PI * 2 + rng() * 0.45;
      const dist = 18 + rng() * 72;
      return {
        angle,
        dist,
        r: 1.6 + rng() * 3.0,
        wobblePhase: rng() * Math.PI * 2,
      };
    });
  }, []);

  // Small talk (20.1s - 21.5s)
  const b9aVisible = sec < 21.52;
  const b9aExpand = easeOutQuart(prog(frame, 20.1, 21.05));
  const b9aExit = 1 - easeInOutSine(prog(frame, 21.25, 21.52));

  // Split bills (21.5s - 22.9s)
  const b9bVisible = sec >= 21.45 && sec < 22.95;
  const b9bIn = easeOutCubic(prog(frame, 21.5, 21.82));
  const b9bSplit = easeInOutQuart(prog(frame, 22.1, 22.8));
  const b9bOut = 1 - easeInOutSine(prog(frame, 22.65, 22.92));
  const vennOffset = lerp(18, 54, b9bSplit);
  const vennR = 36 * lerp(0.55, 1, b9bIn);

  // Mild panic (22.9s - 24.4s)
  const b9cVisible = sec >= 22.85 && sec < 24.42;
  const b9cIn = easeOutCubic(prog(frame, 22.9, 23.2));
  const b9cCollapse = easeInOutQuart(prog(frame, 23.65, 24.25));
  const b9cOut = 1 - easeInOutSine(prog(frame, 24.15, 24.42));
  const barbellHalf = lerp(88, 16, b9cCollapse) * b9cIn;
  const barbellAngle = lerp(
    -18,
    132,
    easeInOutCubic(prog(frame, 22.9, 24.3)),
  );
  const rad = (barbellAngle * Math.PI) / 180;
  const bx1 = CX - Math.cos(rad) * barbellHalf;
  const by1 = ICON_Y - Math.sin(rad) * barbellHalf;
  const bx2 = CX + Math.cos(rad) * barbellHalf;
  const by2 = ICON_Y + Math.sin(rad) * barbellHalf;

  // "Not with AI." sparkle -> solid dot metaphor (26.8s - 29.0s)
  const aiVisible = sec >= 26.75;
  const aiIn = easeOutCubic(prog(frame, 26.8, 27.15));
  const aiCollapse = easeInOutQuart(prog(frame, 27.45, 27.95));
  const aiOut = 1 - easeInOutSine(prog(frame, 28.65, 29.0));
  const sparkleScale = lerp(1, 0, aiCollapse) * aiIn;
  const sparkleRot = lerp(0, 45, aiCollapse);
  const honestDotR = lerp(0, 7.5, easeOutQuart(prog(frame, 27.7, 28.1)));

  return (
    <CanvasStage mode="light">
      <svg
        width={WIDTH}
        height={HEIGHT}
        style={{ position: 'absolute', inset: 0 }}
      >
        {b9aVisible && (
          <g opacity={b9aExit}>
            <circle cx={CX} cy={ICON_Y} r={7.5} fill={COLORS.darkInk} />
            {swarmDots.map((d, i) => {
              const jitter = Math.sin(sec * 14 + d.wobblePhase) * 4.5;
              const rDist = d.dist * lerp(0.1, 1.08, b9aExpand) + jitter;
              return (
                <circle
                  key={i}
                  cx={CX + Math.cos(d.angle) * rDist}
                  cy={ICON_Y + Math.sin(d.angle) * rDist}
                  r={d.r}
                  fill={COLORS.darkInk}
                  opacity={0.78 * b9aExpand}
                />
              );
            })}
          </g>
        )}

        {b9bVisible && (
          <g opacity={b9bIn * b9bOut}>
            <path
              d={`${circlePath(CX - vennOffset, ICON_Y, vennR)} ${circlePath(CX + vennOffset, ICON_Y, vennR)}`}
              fill={COLORS.darkInk}
              fillRule="evenodd"
            />
          </g>
        )}

        {b9cVisible && (
          <g opacity={b9cIn * b9cOut}>
            <line
              x1={bx1}
              y1={by1}
              x2={bx2}
              y2={by2}
              stroke={COLORS.darkInk}
              strokeWidth={1.8}
            />
            <circle cx={bx1} cy={by1} r={13} fill={COLORS.darkInk} />
            <circle cx={bx2} cy={by2} r={13} fill={COLORS.darkInk} />
          </g>
        )}

        {/* "Not with AI." Sparkle collapsing into one plain solid dot */}
        {aiVisible && (
          <g opacity={aiOut}>
            {sparkleScale > 0.01 && (
              <g
                transform={`translate(${CX}, ${ICON_Y}) rotate(${sparkleRot}) scale(${sparkleScale})`}
              >
                <path d={sparklePath(0, 0, 28)} fill={COLORS.darkInk} />
              </g>
            )}
            {honestDotR > 0.1 && (
              <circle
                cx={CX}
                cy={ICON_Y}
                r={honestDotR}
                fill={COLORS.darkInk}
              />
            )}
          </g>
        )}
      </svg>

      <AppleText
        text="Small talk."
        mode="light"
        startSec={20.14}
        fadeInSec={0.3}
        wordStaggerSec={0.08}
        endSec={21.5}
        fadeOutSec={0.2}
        y={595}
      />
      <AppleText
        text="Split bills."
        mode="light"
        startSec={21.54}
        fadeInSec={0.3}
        wordStaggerSec={0.08}
        endSec={22.9}
        fadeOutSec={0.2}
        y={595}
      />
      <AppleText
        text="Mild panic."
        mode="light"
        startSec={22.94}
        fadeInSec={0.3}
        wordStaggerSec={0.08}
        endSec={24.4}
        fadeOutSec={0.22}
        y={595}
      />

      <AppleText
        text="So we built a workaround."
        mode="light"
        startSec={24.5}
        fadeInSec={0.42}
        wordStaggerSec={0.11}
        endSec={26.75}
        fadeOutSec={0.28}
      />
      <AppleText
        text="Not with AI."
        mode="light"
        startSec={26.85}
        fadeInSec={0.32}
        wordStaggerSec={0.08}
        endSec={28.98}
        fadeOutSec={0.28}
        y={575}
      />
    </CanvasStage>
  );
};
