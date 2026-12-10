import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COLORS, MEDIA} from '../data/timeline';
import {FONTS} from '../fonts';
import {MediaFrame, PaperCanvas} from './MediaHelpers';
import {TypewriterBlock} from './MotionPrimitives';

const STRIP_THUMBS = [
  MEDIA.siteBiryaniFloor,
  MEDIA.coffeeCupOutdoor,
  MEDIA.lavonneNight,
  MEDIA.siteStreetSquad,
  MEDIA.rameshwaramCafe,
];

/**
 * Beat 1 (0.0s - 4.0s): Recreates Strip A's exact 2-stage virtual camera motion:
 * 1) f0..f12: Starts full-bleed on B&W hero clip
 * 2) f12..f34: Zooms OUT onto the paper collage canvas (revealing thumbnails & top headline)
 * 3) f46..f96: Zooms IN + pans right onto the typewriter reveal ("third weekend...")
 */
export const PaperCollageIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Stage 1: full-bleed -> paper collage (zoom out)
  const zoomOut = interpolate(frame, [10, 32], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Stage 2: collage -> zoomed right-side copy (zoom in + pan left)
  const zoomInRight = interpolate(frame, [46, 86], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Virtual camera transforms around the 1920x1080 paper canvas
  const stage1Scale = interpolate(zoomOut, [0, 1], [1.82, 1.0]);
  const stage1Y = interpolate(zoomOut, [0, 1], [10, 0]);

  const stage2Scale = interpolate(zoomInRight, [0, 1], [1.0, 1.28]);
  const stage2X = interpolate(zoomInRight, [0, 1], [0, -340]);
  const stage2Y = interpolate(zoomInRight, [0, 1], [0, -25]);

  const camScale = stage1Scale * stage2Scale;
  const camX = stage2X;
  const camY = stage1Y + stage2Y;

  return (
    <PaperCanvas>
      <AbsoluteFill
        style={{
          transform: `translate(${camX}px, ${camY}px) scale(${camScale})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Top headline typing out once zoomed out */}
        <TypewriterBlock
          lines={[{text: 'Saturday night.'}]}
          startFrame={16}
          charsPerFrame={1.3}
          style={{
            position: 'absolute',
            left: 430,
            top: 145,
            fontFamily: FONTS.heading,
            fontSize: 64,
            fontWeight: 800,
            color: COLORS.nayaabBlack,
            letterSpacing: '-0.04em',
          }}
        />

        {/* Bottom-left metadata (2026 / BLR) */}
        <div
          style={{
            position: 'absolute',
            left: 300,
            top: 760,
            opacity: zoomOut,
            fontFamily: FONTS.body,
            fontSize: 28,
            fontWeight: 600,
            lineHeight: 1.15,
            color: '#222',
            textAlign: 'right',
          }}
        >
          2026
          <br />
          BLR
        </div>

        {/* Center B&W hero video box */}
        <div
          style={{
            position: 'absolute',
            left: 430,
            top: 235,
            width: 1060,
            height: 596,
            overflow: 'hidden',
            boxShadow: '0 18px 50px rgba(0,0,0,0.18)',
          }}
        >
          <MediaFrame
            src={MEDIA.fairylightCafe}
            bw
            scaleFrom={1.03}
            scaleTo={1.12}
            objectPosition="center 35%"
          />

          {/* Inside-frame 3-position words */}
          <AbsoluteFill
            style={{
              pointerEvents: 'none',
              fontFamily: FONTS.body,
              fontSize: 34,
              fontWeight: 500,
              color: '#fff',
              textShadow: '0 2px 10px rgba(0,0,0,0.65)',
            }}
          >
            {frame >= 4 && (
              <span style={{position: 'absolute', left: '16%', top: '48%'}}>Saturday</span>
            )}
            {frame >= 14 && (
              <span style={{position: 'absolute', left: '46%', top: '48%'}}>night.</span>
            )}
            {frame >= 26 && (
              <span style={{position: 'absolute', left: '74%', top: '48%'}}>again.</span>
            )}
          </AbsoluteFill>
        </div>

        {/* Orange accent square perched on top-right corner */}
        <div
          style={{
            position: 'absolute',
            left: 1482,
            top: 198,
            width: 44,
            height: 44,
            backgroundColor: COLORS.nayaabOrange,
            opacity: zoomOut,
          }}
        />

        {/* Right-side typewriter kinetic punchline */}
        <TypewriterBlock
          lines={[
            {text: 'third weekend'},
            {text: 'hanging out with'},
            {
              text: 'my houseplants.',
              highlightWord: 'houseplants.',
              highlightColor: COLORS.nayaabOrange,
            },
          ]}
          startFrame={46}
          charsPerFrame={1.25}
          style={{
            position: 'absolute',
            left: 1525,
            top: 390,
            width: 560,
            fontFamily: FONTS.heading,
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: '-0.04em',
            color: COLORS.nayaabBlack,
          }}
        />

        {/* Bottom 5-thumbnail archival strip */}
        <div
          style={{
            position: 'absolute',
            left: 810,
            top: 858,
            display: 'flex',
            gap: 18,
            opacity: zoomOut,
          }}
        >
          {STRIP_THUMBS.map((thumb, idx) => {
            const thumbPop = spring({
              frame: Math.max(0, frame - (16 + idx * 4)),
              fps,
              config: {damping: 14, stiffness: 180},
            });
            return (
              <div
                key={thumb}
                style={{
                  width: 126,
                  height: 126,
                  overflow: 'hidden',
                  transform: `scale(${thumbPop})`,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.16)',
                  backgroundColor: '#111',
                }}
              >
                <Img
                  src={staticFile(thumb)}
                  style={{width: '100%', height: '100%', objectFit: 'cover'}}
                />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </PaperCanvas>
  );
};
