import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export function useTypedText(
  text: string,
  startFrame: number,
  endFrame: number,
  mode: 'type' | 'backspace' = 'type',
): string {
  const frame = useCurrentFrame();
  if (frame < startFrame) {
    return mode === 'type' ? '' : text;
  }
  if (frame >= endFrame) {
    return mode === 'type' ? text : '';
  }

  const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const count = Math.floor(progress * text.length);
  if (mode === 'type') {
    return text.slice(0, count);
  }
  return text.slice(0, Math.max(0, text.length - count));
}

export const BlinkingCaret: React.FC<{
  color?: string;
  height?: number;
  visible?: boolean;
  alwaysOnWhileTyping?: boolean;
}> = ({ color = '#000000', height = 28, visible = true, alwaysOnWhileTyping = false }) => {
  const frame = useCurrentFrame();
  if (!visible) return null;
  const blinkOn = alwaysOnWhileTyping ? true : Math.floor(frame / 14) % 2 === 0;
  return (
    <span
      style={{
        display: 'inline-block',
        width: 2.5,
        height,
        backgroundColor: color,
        marginLeft: 2,
        verticalAlign: 'middle',
        opacity: blinkOn ? 1 : 0,
      }}
    />
  );
};
