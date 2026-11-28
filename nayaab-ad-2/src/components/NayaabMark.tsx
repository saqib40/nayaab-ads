import React from 'react';
import { COLORS, FONT_FAMILY } from '../theme';

interface NayaabMarkProps {
  fontSize?: number;
  color?: string;
}

/**
 * Minimal Nayaab Kannada brand mark ("ನಯಾಬ್") sized to lock cleanly with the Latin wordmark.
 */
export const NayaabMark: React.FC<NayaabMarkProps> = ({
  fontSize = 52,
  color = COLORS.black,
}) => {
  return (
    <span
      style={{
        fontFamily: FONT_FAMILY,
        fontSize,
        fontWeight: 600,
        color,
        lineHeight: 1,
        letterSpacing: '-0.02em',
        display: 'inline-block',
        flexShrink: 0,
      }}
    >
      ನಯಾಬ್
    </span>
  );
};
