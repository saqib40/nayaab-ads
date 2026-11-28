import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { AppleText, CanvasStage } from '../components/CanvasStage';
import {
  COLORS,
  FPS,
  WIDTH,
  HEIGHT,
  easeInOutQuart,
  easeInOutSine,
  easeOutCubic,
  easeOutQuart,
  lerp,
  prog,
} from '../theme';

const CX = WIDTH / 2;
const CY = HEIGHT / 2;

const polygonPoints = (
  sides: number,
  radius: number,
  rotationDeg: number,
): { x: number; y: number }[] => {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i < sides; i++) {
    const angle = ((i * 360) / sides + rotationDeg) * (Math.PI / 180);
    pts.push({
      x: CX + Math.cos(angle) * radius,
      y: CY + Math.sin(angle) * radius,
    });
  }
  return pts;
};

const ptsToStr = (pts: { x: number; y: number }[]) =>
  pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

/**
 * 0.0s - 5.7s: Crisp, snappy opening interface geometry (60 fps)
 * 0.35s - 3.0s: "In Bengaluru, you can't meet another human" (4 dots -> interface frame)
 * 3.0s - 5.65s: "without an app in between." (morphing polygons -> clean ring -> 6 dots break free)
 */
export const Act1OpeningPolygons: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;

  const blackCoverOpacity = 1 - easeOutCubic(prog(frame, 0.0, 0.38));

  const dotsAppear = easeOutCubic(prog(frame, 0.85, 1.55));
  const squareTrace = easeInOutQuart(prog(frame, 1.4, 2.75));
  const squareRot = lerp(0, 22, easeInOutSine(prog(frame, 2.2, 4.2)));
  const squareRadius = lerp(310, 365, easeInOutSine(prog(frame, 2.2, 3.8)));
  const squareFadeOut = 1 - easeInOutSine(prog(frame, 3.3, 4.1));

  const orbitOpacity =
    easeOutCubic(prog(frame, 1.25, 1.9)) *
    (1 - easeInOutSine(prog(frame, 4.8, 5.45)));

  const hexIn = easeInOutSine(prog(frame, 2.5, 3.2));
  const hexOut = 1 - easeInOutSine(prog(frame, 4.3, 5.0));
  const hexOpacity = hexIn * hexOut;
  const hexRot1 = lerp(-15, 78, prog(frame, 2.5, 5.1));
  const hexRot2 = lerp(30, -52, prog(frame, 2.6, 5.1));

  const octIn = easeInOutSine(prog(frame, 2.9, 3.6));
  const octOut = 1 - easeInOutSine(prog(frame, 4.6, 5.25));
  const octOpacity = octIn * octOut;
  const octRot = lerp(22.5, 112, prog(frame, 2.9, 5.25));

  const circleIn = easeInOutSine(prog(frame, 3.6, 4.35));
  const circleOut = 1 - easeInOutSine(prog(frame, 5.1, 5.65));
  const circleOpacity = circleIn * circleOut;
  const circleR = lerp(340, 390, easeInOutSine(prog(frame, 3.6, 5.3)));

  // 6 dots break free upward-right into Act 2's particle stream
  const sixDotsIn = easeOutCubic(prog(frame, 4.4, 4.95));
  const sixDotsOut = 1 - easeOutCubic(prog(frame, 5.4, 5.7));
  const sixDotsDetach = easeOutQuart(prog(frame, 5.05, 5.7));

  const sqPts = polygonPoints(4, squareRadius, 45 + squareRot);
  const hexPts1 = polygonPoints(6, 365, hexRot1);
  const hexPts2 = polygonPoints(6, 405, hexRot2);
  const octPts = polygonPoints(8, 385, octRot);

  return (
    <CanvasStage mode="light">
      <svg
        width={WIDTH}
        height={HEIGHT}
        style={{ position: 'absolute', inset: 0 }}
      >
        {squareFadeOut > 0.005 && dotsAppear > 0.005 && (
          <g opacity={squareFadeOut}>
            <polygon
              points={ptsToStr(sqPts)}
              fill="none"
              stroke={COLORS.darkInk}
              strokeWidth={1.3}
              strokeDasharray={2400}
              strokeDashoffset={2400 * (1 - squareTrace)}
              opacity={0.45 * squareTrace}
            />
            {sqPts.map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r={3.5}
                fill={COLORS.darkInk}
                opacity={dotsAppear * (1 - prog(frame, 2.7, 3.3))}
              />
            ))}
          </g>
        )}

        {hexOpacity > 0.005 && (
          <g opacity={hexOpacity}>
            <polygon
              points={ptsToStr(hexPts1)}
              fill="none"
              stroke={COLORS.darkInk}
              strokeWidth={1.3}
              opacity={0.55}
            />
            <polygon
              points={ptsToStr(hexPts2)}
              fill="none"
              stroke={COLORS.darkInk}
              strokeWidth={1.1}
              opacity={0.28}
            />
            {hexPts1.map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r={3.4}
                fill={COLORS.darkInk}
                opacity={0.75}
              />
            ))}
          </g>
        )}

        {octOpacity > 0.005 && (
          <polygon
            points={ptsToStr(octPts)}
            fill="none"
            stroke={COLORS.darkInk}
            strokeWidth={1.1}
            opacity={octOpacity * 0.4}
          />
        )}

        {orbitOpacity > 0.005 && (
          <g opacity={orbitOpacity}>
            {[0, 1, 2, 3].map((i) => {
              const baseAngle = i * 90 + 25 + sec * 26;
              const rad = (baseAngle * Math.PI) / 180;
              const tailRad = ((baseAngle - 11) * Math.PI) / 180;
              const r = lerp(420, 375, easeInOutSine(prog(frame, 1.5, 4.9)));
              const x1 = CX + Math.cos(rad) * r;
              const y1 = CY + Math.sin(rad) * r;
              const x2 = CX + Math.cos(tailRad) * r;
              const y2 = CY + Math.sin(tailRad) * r;
              return (
                <g key={i}>
                  <line
                    x1={x2}
                    y1={y2}
                    x2={x1}
                    y2={y1}
                    stroke={COLORS.darkInk}
                    strokeWidth={1.2}
                    opacity={0.5}
                  />
                  <circle cx={x1} cy={y1} r={3.6} fill={COLORS.darkInk} />
                </g>
              );
            })}
          </g>
        )}

        {(circleOpacity > 0.005 || sixDotsIn * sixDotsOut > 0.005) && (
          <g>
            {circleOpacity > 0.005 && (
              <circle
                cx={CX}
                cy={CY}
                r={circleR}
                fill="none"
                stroke={COLORS.darkInk}
                strokeWidth={1.3}
                opacity={circleOpacity * 0.45}
              />
            )}
            {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
              const rad = ((deg + sec * 14) * Math.PI) / 180;
              const rInner = lerp(circleR - 60, 200, sixDotsDetach);
              return (
                <circle
                  key={idx}
                  cx={CX + Math.cos(rad) * rInner}
                  cy={
                    CY +
                    Math.sin(rad) * rInner * lerp(1, 0.45, sixDotsDetach) -
                    sixDotsDetach * 95
                  }
                  r={3.8}
                  fill={COLORS.darkInk}
                  opacity={sixDotsIn * sixDotsOut}
                />
              );
            })}
          </g>
        )}
      </svg>

      <AppleText
        text="In Bengaluru, you can’t meet another human"
        mode="light"
        startSec={0.45}
        fadeInSec={0.45}
        wordStaggerSec={0.12}
        endSec={2.95}
        fadeOutSec={0.32}
      />
      <AppleText
        text="without an app in between."
        mode="light"
        startSec={3.02}
        fadeInSec={0.42}
        wordStaggerSec={0.12}
        endSec={5.55}
        fadeOutSec={0.35}
      />

      {blackCoverOpacity > 0.005 && (
        <AbsoluteFill
          style={{ backgroundColor: '#000', opacity: blackCoverOpacity }}
        />
      )}
    </CanvasStage>
  );
};
