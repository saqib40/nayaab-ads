import React, { useEffect, useMemo, useRef } from 'react';
import { useCurrentFrame } from 'remotion';
import { AppleText, CanvasStage } from '../components/CanvasStage';
import {
  COLORS,
  FPS,
  WIDTH,
  HEIGHT,
  clamp01,
  createRng,
  easeInCubic,
  easeInOutCubic,
  easeInOutQuart,
  easeInOutSine,
  easeOutCubic,
  easeOutQuart,
  lerp,
  prog,
} from '../theme';

const CX = WIDTH / 2;
const CY = HEIGHT / 2;

interface PackedCircle {
  moundX: number;
  moundY: number;
  r: number;
  scatterX: number;
  scatterY: number;
  dropDelay: number;
  spillDelay: number;
  spillVx: number;
  isBloomDot: boolean;
}

/**
 * 5.4s - 12.8s (Canvas2D Motion-Blurred Particle Physics at 60 FPS):
 * - 5.4s - 7.8s: "An app to hail an auto." (fluid droplets with true velocity-stretched motion blur)
 * - 7.8s - 9.7s: "An app for one tomato." (bloom & upward camera pan)
 * - 9.7s - 12.65s: "An app to drink water." (gravity drop + damped bounce into packed dome,
 *                   then parabolic waterfall spill + FULL downward exit before 12.65s!)
 */
export const Act2AppsAbundance: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const orbitDots = useMemo(() => {
    const rng = createRng(1042);
    return Array.from({ length: 16 }, (_, i) => ({
      baseAngle: (i / 16) * Math.PI * 2 + rng() * 0.35,
      rx: 320 + rng() * 230,
      ry: 115 + rng() * 95,
      r: 3.4 + rng() * 6.5,
      angularSpeed: 2.3 + rng() * 1.1, // rad/sec
      waveAmp: 20 + rng() * 22,
      wavePhase: rng() * Math.PI * 2,
      entryX: CX + (rng() - 0.5) * 440,
      entryY: 200 + rng() * 140,
    }));
  }, []);

  const moundCircles = useMemo<PackedCircle[]>(() => {
    const rng = createRng(2099);
    const radii: number[] = [];
    for (let i = 0; i < 42; i++) {
      if (i < 5) radii.push(21 + rng() * 9);
      else if (i < 16) radii.push(11 + rng() * 8);
      else radii.push(4.5 + rng() * 5.5);
    }
    radii.sort((a, b) => b - a);

    const placed: { x: number; y: number; r: number }[] = [];
    const baseY = 500;

    for (let i = 0; i < radii.length; i++) {
      const r = radii[i];
      const maxSpread = i < 6 ? 150 : i < 18 ? 225 : 265;
      let bestX = CX;
      let bestY = baseY - r;
      let bestScore = 1e9;

      for (let attempt = 0; attempt < 24; attempt++) {
        const candX = CX + (rng() - 0.5) * 2 * maxSpread;
        let candY = baseY - r;
        for (const p of placed) {
          const dx = candX - p.x;
          const minDist = r + p.r + 2.5;
          if (Math.abs(dx) < minDist) {
            const dyReq = Math.sqrt(minDist * minDist - dx * dx);
            candY = Math.min(candY, p.y - dyReq);
          }
        }
        const score = baseY - candY + Math.abs(candX - CX) * 0.35;
        if (score < bestScore) {
          bestScore = score;
          bestX = candX;
          bestY = candY;
        }
      }
      placed.push({ x: bestX, y: bestY, r });
    }

    return placed.map((p, idx) => {
      const rightness = clamp01((p.x - (CX - 270)) / 540);
      return {
        moundX: p.x,
        moundY: p.y,
        r: p.r,
        scatterX: CX + (rng() - 0.5) * 520,
        // Keep ALL bloom circles strictly above y=475 so they NEVER overlap y=605 text
        scatterY: 245 + rng() * 220,
        dropDelay: rng() * 0.42,
        spillDelay: (1 - rightness) * 0.38 + rng() * 0.09,
        spillVx: 130 + rightness * 170 + rng() * 80,
        isBloomDot: idx < 15,
      };
    });
  }, []);

  // Text motion transforms
  const camPan = easeInOutCubic(prog(frame, 9.15, 9.85));
  const tomatoPanY = lerp(0, -680, camPan);

  const tiltT = easeInOutSine(prog(frame, 11.35, 12.2));
  const textTiltDeg = lerp(0, 26, tiltT);
  const fullExitT = easeInCubic(prog(frame, 11.75, 12.62));
  const textExitX = lerp(0, 220, fullExitT);
  const textExitY = lerp(0, 920, fullExitT);

  // Draw Canvas2D particles with directional velocity-stretched motion blur!
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    const drawMotionDot = (
      x: number,
      y: number,
      prevX: number,
      prevY: number,
      r: number,
      alpha: number,
    ) => {
      if (alpha <= 0.005 || y > HEIGHT + 90 || y < -160) return;
      const dx = x - prevX;
      const dy = y - prevY;
      const speed = Math.hypot(dx, dy);

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = COLORS.darkInk;

      if (speed > 1.8) {
        const angle = Math.atan2(dy, dx);
        const stretch = Math.min(r * 2.4, speed * 0.55);
        ctx.translate(x - dx * 0.25, y - dy * 0.25);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, r + stretch, Math.max(1.2, r * 0.92), 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const dtStep = 1 / FPS;

    // Phase 1: Fluid curl-orbiting droplets (5.4s -> 7.82s)
    if (sec < 7.85) {
      const computeOrbit = (tSec: number, d: (typeof orbitDots)[number]) => {
        const f = tSec * FPS;
        const sweepIn = easeInOutQuart(prog(f, 5.4, 6.25));
        const collapse = easeInOutQuart(prog(f, 6.95, 7.8));
        const radiusScale =
          easeOutCubic(prog(f, 5.4, 6.1)) * (1 - collapse);
        const spinBoost = lerp(1, 2.3, collapse);
        const theta = d.baseAngle + (tSec - 5.4) * d.angularSpeed * spinBoost;
        const wave =
          Math.sin(tSec * 3.1 + d.wavePhase) * d.waveAmp * (1 - collapse);
        const tx = CX + Math.cos(theta) * d.rx * radiusScale;
        const ty = lerp(CY, 450, collapse) + Math.sin(theta) * d.ry * radiusScale + wave;
        const x = lerp(d.entryX, tx, sweepIn);
        const y = lerp(d.entryY, ty, sweepIn);
        const depth = 1 + 0.24 * Math.sin(theta) * (1 - collapse);
        const r = lerp(d.r * depth, 3.2, collapse);
        const alpha = easeOutCubic(prog(f, 5.4, 5.75));
        return { x, y, r, alpha };
      };

      for (const d of orbitDots) {
        const cur = computeOrbit(sec, d);
        const prev = computeOrbit(Math.max(5.4, sec - dtStep), d);
        drawMotionDot(cur.x, cur.y, prev.x, prev.y, cur.r, cur.alpha);
      }
    }

    // Phase 2-4: Bloom -> Gravity Mound -> Waterfall Spill (7.75s -> 12.7s)
    if (sec >= 7.72) {
      const computeMound = (tSec: number, c: PackedCircle, idx: number) => {
        const f = tSec * FPS;
        const bloomT = easeOutQuart(prog(f, 7.8, 8.6));
        const floatDrift = -25 * easeInOutSine(prog(f, 7.8, 9.2));
        const bloomX = lerp(CX, c.scatterX, bloomT);
        const bloomY = lerp(450, c.scatterY, bloomT) + floatDrift;

        const dropStart = 9.25 + c.dropDelay;
        const dropEnd = dropStart + 0.72;
        const dropP = prog(f, dropStart, dropEnd);
        const gravP = dropP * dropP;

        const startX = c.isBloomDot
          ? bloomX
          : c.moundX + (idx % 2 === 0 ? 12 : -12);
        const startY = c.isBloomDot ? bloomY : -50 - (idx % 6) * 40;

        const postLand = Math.max(0, tSec - dropEnd);
        const bounce =
          postLand > 0 && postLand < 0.45
            ? -Math.abs(Math.sin((postLand / 0.21) * Math.PI)) *
              15 *
              Math.exp(-postLand * 7.5)
            : 0;

        let cx = lerp(startX, c.moundX, easeOutCubic(dropP));
        let cy = lerp(startY, c.moundY, gravP) + bounce;

        const tTilt = easeInOutSine(prog(f, 11.35, 12.2));
        const tiltDeg = lerp(0, 26, tTilt);
        const exitT = easeInCubic(prog(f, 11.75, 12.62));
        const exX = lerp(0, 220, exitT);
        const exY = lerp(0, 920, exitT);

        const rad = (tiltDeg * Math.PI) / 180;
        const dx0 = cx - CX;
        const dy0 = cy - 540;
        cx = CX + dx0 * Math.cos(rad) - dy0 * Math.sin(rad) + exX;
        cy = 540 + dx0 * Math.sin(rad) + dy0 * Math.cos(rad) + exY;

        const spillStart = 11.35 + c.spillDelay;
        const spillDt = Math.max(0, tSec - spillStart);
        if (spillDt > 0) {
          cx += c.spillVx * spillDt;
          cy += 80 * spillDt + 860 * spillDt * spillDt;
        }

        const alpha = c.isBloomDot
          ? easeOutCubic(prog(f, 7.78, 8.0))
          : easeOutCubic(prog(f, dropStart, dropStart + 0.2));

        return { x: cx, y: cy, r: c.r * lerp(0.45, 1, bloomT), alpha };
      };

      moundCircles.forEach((c, idx) => {
        const cur = computeMound(sec, c, idx);
        const prev = computeMound(Math.max(7.72, sec - dtStep), c, idx);
        drawMotionDot(cur.x, cur.y, prev.x, prev.y, cur.r, cur.alpha);
      });
    }
  }, [frame, sec, orbitDots, moundCircles]);

  return (
    <CanvasStage mode="light">
      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        style={{ position: 'absolute', inset: 0 }}
      />

      <AppleText
        text="An app to hail an auto."
        mode="light"
        startSec={5.6}
        fadeInSec={0.42}
        wordStaggerSec={0.11}
        endSec={7.42}
        fadeOutSec={0.28}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateY(${tomatoPanY}px)`,
        }}
      >
        <AppleText
          text="An app for one tomato."
          mode="light"
          startSec={7.82}
          fadeInSec={0.38}
          wordStaggerSec={0.1}
          endSec={9.35}
          fadeOutSec={0.25}
          y={605}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${textExitX}px, ${textExitY}px) rotate(${textTiltDeg}deg)`,
          transformOrigin: `${CX}px 540px`,
        }}
      >
        <AppleText
          text="An app to drink water."
          mode="light"
          startSec={9.7}
          fadeInSec={0.4}
          wordStaggerSec={0.11}
          endSec={12.75}
          fadeOutSec={0.05}
          y={585}
        />
      </div>
    </CanvasStage>
  );
};
