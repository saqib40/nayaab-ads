import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from '../data/timeline';
import {FONTS} from '../fonts';
import {BlurSweepText, CameraRig} from './MotionPrimitives';

/**
 * Beat 5 (12.8s - 13.8s): 1-second italic serif blur-sweep & tracking settle (Strip E).
 */
export const ItalicSerifCard: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 50%, ${COLORS.gradientCenter} 10%, ${COLORS.gradientEdge} 100%)`,
      }}
    >
      <CameraRig zoomFrom={0.97} zoomTo={1.04} handheld={0.4}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <BlurSweepText
            text="THE VIBE CHECK."
            durationFrames={14}
            style={{
              fontFamily: FONTS.serifItalic,
              fontStyle: 'italic',
              fontSize: 134,
              color: COLORS.cobaltBlue,
            }}
          />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
