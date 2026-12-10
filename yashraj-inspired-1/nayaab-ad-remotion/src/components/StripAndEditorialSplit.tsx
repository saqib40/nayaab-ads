import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {COLORS, MEDIA} from '../data/timeline';
import {FONTS} from '../fonts';
import {MediaFrame, PaperCanvas} from './MediaHelpers';
import {CameraRig} from './MotionPrimitives';

const SPLIT_WORDS = ['WEIRD', 'VIBES', 'STAY', 'HOME.'];

/**
 * Beat 6 (13.8s - 17.5s): Recreates Strip F:
 * - Phase A (0..42f): Center horizontal slit/barn-door wipe opens 0% -> 100% full-screen
 * - Phase B (42..89f): 3-tier editorial split with word-by-word orange headline + zooming B&W base
 */
export const StripAndEditorialSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const isPhaseB = frame >= 42;

  if (!isPhaseB) {
    // Two-stage vertical slit wipe: opens to 360px band, pauses briefly, then expands to full 1080px
    const stripHeight = interpolate(frame, [4, 16, 22, 34], [0, 380, 380, 1080], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const topOffset = 540 - stripHeight / 2;

    return (
      <AbsoluteFill>
        {/* Base warm cafe clip */}
        <CameraRig zoomFrom={1.06} zoomTo={1.0} handheld={0.9}>
          <MediaFrame src={MEDIA.clipBambooCafe} warmGrade scaleFrom={1.02} scaleTo={1.06} />
        </CameraRig>

        {/* Center horizontal cinema strip expanding to full-screen */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: topOffset,
            height: stripHeight,
            overflow: 'hidden',
            boxShadow: '0 0 40px rgba(0,0,0,0.45)',
          }}
        >
          <div style={{position: 'absolute', left: 0, right: 0, top: -topOffset, height: 1080}}>
            <CameraRig zoomFrom={1.12} zoomTo={1.02} handheld={0.8}>
              <MediaFrame
                src={MEDIA.bengaluruStreetTrees}
                scaleFrom={1.0}
                scaleTo={1.06}
                objectPosition="center center"
              />
            </CameraRig>
          </div>
        </div>

        {/* Bottom crisp white caption */}
        <div
          style={{
            position: 'absolute',
            bottom: 84,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONTS.body,
            fontSize: 30,
            fontWeight: 600,
            color: COLORS.white,
            letterSpacing: '0.02em',
            textShadow: '0 2px 14px rgba(0,0,0,0.85)',
          }}
        >
          HOSTS CHECK YOUR IG &amp; SPOTIFY.{' '}
          <span style={{opacity: 0.85, fontWeight: 400}}>(JUDGING RESPECTFULLY)</span>
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B: Editorial 3-tier split (Strip F bottom half)
  const localFrame = frame - 42;
  const wordCount = Math.min(SPLIT_WORDS.length, Math.floor(localFrame / 7) + 1);

  return (
    <PaperCanvas>
      {/* Top off-white panel with word-by-word bold orange headline */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 365,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 120px',
        }}
      >
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 84,
            fontWeight: 800,
            letterSpacing: '-0.035em',
            wordSpacing: '0.08em',
            color: COLORS.nayaabOrange,
            textAlign: 'center',
          }}
        >
          {SPLIT_WORDS.slice(0, wordCount).join(' ')}
        </div>
      </div>

      {/* Middle narrow horizontal color strip */}
      <div
        style={{
          position: 'absolute',
          top: 375,
          left: 0,
          right: 0,
          height: 92,
          overflow: 'hidden',
        }}
      >
        <CameraRig zoomFrom={1.04} zoomTo={1.12} panXFrom={-15} panXTo={15} handheld={0.4}>
          <MediaFrame
            src={MEDIA.grassSunlight}
            scaleFrom={1.04}
            scaleTo={1.08}
            objectPosition="center 40%"
          />
        </CameraRig>
      </div>

      {/* Bottom desaturated B&W portrait close-up pushing in */}
      <div
        style={{
          position: 'absolute',
          top: 500,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
        }}
      >
        <CameraRig snapFrom={1.08} snapFrames={6} zoomFrom={1.0} zoomTo={1.1} handheld={0.7}>
          <MediaFrame
            src={MEDIA.chaiStoriesCafe}
            bw
            scaleFrom={1.04}
            scaleTo={1.1}
            objectPosition="center 35%"
          />
        </CameraRig>
      </div>
    </PaperCanvas>
  );
};
