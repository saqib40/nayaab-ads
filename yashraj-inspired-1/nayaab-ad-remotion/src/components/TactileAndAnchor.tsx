import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {COLORS, MEDIA} from '../data/timeline';
import {FONTS} from '../fonts';
import {EditorialVignette, MediaFrame} from './MediaHelpers';
import {CameraRig} from './MotionPrimitives';

/**
 * Beat 10 (26.0s - 29.8s): Recreates Strip H:
 * - Phase A (0..38f): Tactile close-up with camera drift & spaced horizontal line
 * - Phase B (38..91f): Wide anchor group shot with bold cream headline rising up
 *   from behind the lower foreground + snap zoom
 */
export const TactileAndAnchor: React.FC = () => {
  const frame = useCurrentFrame();
  const isAnchor = frame >= 38;

  if (!isAnchor) {
    const words = ['cheaper', 'than', 'therapy.', '(probably.)'];
    return (
      <AbsoluteFill>
        <CameraRig snapFrom={1.1} snapFrames={6} zoomFrom={1.0} zoomTo={1.09} handheld={0.9}>
          <MediaFrame
            src={MEDIA.bwCoffeeCake}
            bw
            scaleFrom={1.02}
            scaleTo={1.08}
            objectPosition="center center"
          />
        </CameraRig>
        <EditorialVignette />

        <div
          style={{
            position: 'absolute',
            left: 140,
            right: 140,
            bottom: 110,
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: FONTS.body,
            fontSize: 34,
            fontWeight: 600,
            color: COLORS.white,
            textShadow: '0 2px 14px rgba(0,0,0,0.85)',
          }}
        >
          {words.map((w, idx) => (
            <span
              key={w}
              style={{
                opacity: frame >= idx * 7 ? 1 : 0,
              }}
            >
              {w}
            </span>
          ))}
        </div>
      </AbsoluteFill>
    );
  }

  const localFrame = frame - 38;
  // Text rises up into center-top like Strip H ("THE IDEA OF BEING REAL...")
  const riseY = interpolate(localFrame, [0, 8], [70, 0], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const popScale = interpolate(localFrame, [0, 8], [0.84, 1.0], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <CameraRig
        snapFrom={1.14}
        snapFrames={7}
        zoomFrom={1.0}
        zoomTo={1.07}
        handheld={0.9}
        pulseFrames={[22]}
      >
        <MediaFrame
          src={MEDIA.siteStreetSquad}
          warmGrade
          scaleFrom={1.0}
          scaleTo={1.06}
          objectPosition="center 55%"
        />
      </CameraRig>
      <EditorialVignette />

      <AbsoluteFill
        style={{
          justifyContent: 'flex-start',
          alignItems: 'center',
          padding: '150px 140px 0 140px',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: '-0.025em',
            wordSpacing: '0.07em',
            color: COLORS.creamCaption,
            textAlign: 'center',
            textShadow: '0 6px 32px rgba(0,0,0,0.65)',
            transform: `translateY(${riseY}px) scale(${popScale})`,
          }}
        >
          NOT A DATING APP.
          <br />
          JUST YOUR CROWD.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
