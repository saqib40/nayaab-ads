import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

export interface TouchWaypoint {
  frame: number;
  x: number;
  y: number;
  opacity?: number;
}

interface TouchPointerProps {
  waypoints: TouchWaypoint[];
  tapFrames?: readonly number[];
  /** Inclusive [start, end] ranges when finger is holding & dragging an item */
  dragRanges?: readonly [number, number][];
  dark?: boolean;
  origin?: 'center' | 'top-left';
}

/**
 * Mobile fingertip touch indicator (replaces desktop mouse cursor):
 * soft translucent touch circle + crisp tap ripple + active hold ring while dragging.
 */
export const TouchPointer: React.FC<TouchPointerProps> = ({
  waypoints,
  tapFrames = [],
  dragRanges = [],
  dark = false,
  origin = 'top-left',
}) => {
  const frame = useCurrentFrame();
  if (waypoints.length === 0) return null;

  const sorted = [...waypoints].sort((a, b) => a.frame - b.frame);
  const frames = sorted.map((w) => w.frame);
  const safeFrames = frames.length === 1 ? [frames[0], frames[0] + 1] : frames;
  const safeXs = sorted.length === 1 ? [sorted[0].x, sorted[0].x] : sorted.map((w) => w.x);
  const safeYs = sorted.length === 1 ? [sorted[0].y, sorted[0].y] : sorted.map((w) => w.y);
  const safeOpacities =
    sorted.length === 1
      ? [sorted[0].opacity ?? 1, sorted[0].opacity ?? 1]
      : sorted.map((w) => w.opacity ?? 1);

  const x = interpolate(frame, safeFrames, safeXs, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const y = interpolate(frame, safeFrames, safeYs, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const opacity = interpolate(frame, safeFrames, safeOpacities, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (opacity <= 0.01) return null;

  const isDragging = dragRanges.some(([s, e]) => frame >= s && frame <= e);

  let pressScale = isDragging ? 0.84 : 1;
  let rippleProgress = -1;
  for (const tf of tapFrames) {
    const dt = frame - tf;
    if (dt >= 0 && dt <= 16) {
      if (!isDragging) {
        pressScale =
          dt < 4
            ? interpolate(dt, [0, 4], [1, 0.78])
            : interpolate(dt, [4, 12], [0.78, 1], { extrapolateRight: 'clamp' });
      }
      rippleProgress = dt / 16;
      break;
    }
  }

  const ringColor = dark ? '#FFFFFF' : '#111111';
  const fillColor = dark ? 'rgba(255,255,255,0.22)' : 'rgba(17,17,17,0.14)';

  return (
    <div
      style={{
        position: 'absolute',
        left: origin === 'center' ? '50%' : 0,
        top: origin === 'center' ? '50%' : 0,
        transform: `translate(${x}px, ${y}px)`,
        pointerEvents: 'none',
        zIndex: 100,
        opacity,
      }}
    >
      {rippleProgress >= 0 && (
        <div
          style={{
            position: 'absolute',
            left: -18,
            top: -18,
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: `2px solid ${ringColor}`,
            transform: `scale(${0.5 + rippleProgress * 1.25})`,
            opacity: 1 - rippleProgress,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: -14,
          top: -14,
          width: 28,
          height: 28,
          borderRadius: '50%',
          backgroundColor: isDragging ? (dark ? 'rgba(255,255,255,0.34)' : 'rgba(17,17,17,0.24)') : fillColor,
          border: `2px solid ${ringColor}`,
          boxShadow: '0 3px 10px rgba(0,0,0,0.18)',
          transform: `scale(${pressScale})`,
        }}
      />
    </div>
  );
};
