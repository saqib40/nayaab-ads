import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export interface CameraKeyframe {
  frame: number;
  scale: number;
  x: number; // % offset of stage width (negative moves camera right)
  y: number; // % offset of stage height (negative moves camera down)
}

interface CameraRigProps {
  keyframes: CameraKeyframe[];
  backgroundColor?: string;
  children: React.ReactNode;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  keyframes,
  backgroundColor = '#FFFFFF',
  children,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);
  const frames = sorted.map((k) => k.frame);
  const scales = sorted.map((k) => k.scale);
  const xs = sorted.map((k) => k.x);
  const ys = sorted.map((k) => k.y);

  const scale = interpolate(frame, frames, scales, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const xPct = interpolate(frame, frames, xs, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const yPct = interpolate(frame, frames, ys, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Automatically adapt 16:9 macro camera keyframes cleanly to 9:16 vertical mobile framing
  const isPortrait = height > width;
  const effectiveScale = isPortrait ? 1.98 + (scale - 1.12) * 0.72 : scale;
  const effectiveX = isPortrait ? xPct * 0.25 : xPct;
  const effectiveY = isPortrait ? -1.5 + yPct * 0.42 : yPct;

  const translateX = (effectiveX / 100) * width;
  const translateY = (effectiveY / 100) * height;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor,
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate(${translateX}px, ${translateY}px) scale(${effectiveScale})`,
          transformOrigin: 'center center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
};
