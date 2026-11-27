import React from 'react';
import {FONT_SANS} from '../styles/fonts';

interface MicroHudProps {
  topLeft: string;
  topCenter: string;
  bottomLeft: string;
  bottomCenter: string;
  color?: string;
}

/**
 * Tiny corner/center editorial metadata labels matching demo.mp4's HUD grid.
 */
export const MicroHud: React.FC<MicroHudProps> = ({
  topLeft,
  topCenter,
  bottomLeft,
  bottomCenter,
  color = '#ffffff',
}) => {
  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    fontFamily: FONT_SANS,
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: '-0.01em',
    color,
    lineHeight: 1,
    pointerEvents: 'none',
    userSelect: 'none',
    zIndex: 50,
  };

  return (
    <>
      <div style={{...baseStyle, top: 76, left: 78}}>{topLeft}</div>
      <div
        style={{
          ...baseStyle,
          top: 76,
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        {topCenter}
      </div>
      <div style={{...baseStyle, bottom: 76, left: 78}}>{bottomLeft}</div>
      <div
        style={{
          ...baseStyle,
          bottom: 76,
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        {bottomCenter}
      </div>
    </>
  );
};
