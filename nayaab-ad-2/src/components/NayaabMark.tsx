import React from 'react';
import { COLORS } from '../theme';

interface NayaabMarkProps {
  size?: number;
  color?: string;
  accentColor?: string;
  dotsProgress?: number;
}

/**
 * Geometric Swiss monogram mark for Nayaab:
 * Bold architectural N-frame with two circular human/node dots.
 */
export const NayaabMark: React.FC<NayaabMarkProps> = ({
  size = 100,
  color = COLORS.black,
  accentColor = color,
  dotsProgress = 1,
}) => {
  const dotR = 11 * Math.max(0, Math.min(1, dotsProgress));

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      style={{ display: 'block', flexShrink: 0 }}
    >
      {/* Left vertical pillar */}
      <rect x="10" y="10" width="22" height="80" fill={color} />
      {/* Geometric diagonal bar */}
      <polygon points="10,10 34,10 90,90 66,90" fill={color} />
      {/* Right vertical pillar */}
      <rect x="68" y="10" width="22" height="80" fill={color} />
      {/* Two witness / human dots nestled in opposing negative corners */}
      <circle cx="79" cy="21" r={dotR} fill={accentColor === color ? (color === '#000000' ? '#F0EBE8' : '#000000') : accentColor} />
      <circle cx="21" cy="79" r={dotR} fill={accentColor === color ? (color === '#000000' ? '#F0EBE8' : '#000000') : accentColor} />
    </svg>
  );
};
