import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

export interface CursorWaypoint {
  frame: number;
  x: number;
  y: number;
  opacity?: number;
}

interface CursorLayerProps {
  waypoints: CursorWaypoint[];
  clickFrames?: readonly number[];
  dark?: boolean;
  /** 'top-left' anchors inside a position:relative card container so cursor scales with CameraRig */
  origin?: 'center' | 'top-left';
}

export const CursorLayer: React.FC<CursorLayerProps> = ({
  waypoints,
  clickFrames = [],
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

  let clickScale = 1;
  let rippleProgress = -1;
  for (const cf of clickFrames) {
    const dt = frame - cf;
    if (dt >= 0 && dt <= 14) {
      clickScale =
        dt < 4
          ? interpolate(dt, [0, 4], [1, 0.82])
          : interpolate(dt, [4, 10], [0.82, 1], { extrapolateRight: 'clamp' });
      rippleProgress = dt / 14;
      break;
    }
  }

  if (opacity <= 0.01) return null;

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
            left: -16,
            top: -16,
            width: 32,
            height: 32,
            borderRadius: '50%',
            border: `2px solid ${dark ? '#FFFFFF' : '#000000'}`,
            transform: `scale(${0.4 + rippleProgress * 1.3})`,
            opacity: 1 - rippleProgress,
          }}
        />
      )}
      {/* Tip of pointer sits exactly at (0, 0) -> (x, y) */}
      <svg
        width="26"
        height="30"
        viewBox="0 0 28 32"
        style={{
          transform: `translate(-2px, -2px) scale(${clickScale})`,
          transformOrigin: '2px 2px',
          filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.22))',
        }}
      >
        <path
          d="M3 2L3 24L9.2 18.2L13.8 28L17.4 26.3L12.8 16.5L21 16.5L3 2Z"
          fill={dark ? '#FFFFFF' : '#000000'}
          stroke={dark ? '#000000' : '#FFFFFF'}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
