import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {COLORS, MEDIA} from '../data/timeline';
import {FONTS} from '../fonts';
import {EditorialVignette, MediaFrame} from './MediaHelpers';
import {CameraRig} from './MotionPrimitives';

/**
 * Beat 2 (4.0s - 6.8s): Dual-cut framed B-roll inside crimson mat with white inner hairline (Strip B).
 * Snaps between two distinct angles/shots with easeOutExpo punch-zooms and handheld sway.
 */
export const FramedBroll: React.FC = () => {
  const frame = useCurrentFrame();
  const phase2 = frame >= 32;
  const localFrame = phase2 ? frame - 32 : frame;

  const captionScale = interpolate(localFrame, [0, 5], [1.14, 1.0], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.matCrimson, padding: '44px 108px'}}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
        }}
      >
        <CameraRig
          key={phase2 ? 'shot2' : 'shot1'}
          snapFrom={1.12}
          snapFrames={6}
          zoomFrom={1.0}
          zoomTo={1.07}
          handheld={1.25}
          pulseFrames={phase2 ? [0] : [0, 16]}
        >
          <MediaFrame
            src={phase2 ? MEDIA.siteCafeDuo : MEDIA.laptopPitchdeckCafe}
            warmGrade
            scaleFrom={phase2 ? 1.04 : 1.02}
            scaleTo={phase2 ? 1.12 : 1.08}
            objectPosition={phase2 ? 'center 25%' : 'center 42%'}
          />
        </CameraRig>
        <EditorialVignette />

        {/* Thin white inner hairline border inset inside the photo */}
        <div
          style={{
            position: 'absolute',
            inset: 52,
            border: '2px solid rgba(255,255,255,0.88)',
            pointerEvents: 'none',
          }}
        />

        {/* Centered bold white caption */}
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 68,
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: COLORS.white,
              textAlign: 'center',
              textShadow: '0 4px 26px rgba(0,0,0,0.72)',
              transform: `scale(${captionScale})`,
              padding: '0 100px',
            }}
          >
            {phase2 ? 'GOT A PITCH DECK.' : 'ASKED FOR WIFI.'}
          </div>
        </AbsoluteFill>
      </div>
    </AbsoluteFill>
  );
};
