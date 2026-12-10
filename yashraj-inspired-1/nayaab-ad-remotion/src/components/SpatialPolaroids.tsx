import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COLORS, MEDIA} from '../data/timeline';
import {FONTS} from '../fonts';
import {EditorialVignette, MediaFrame} from './MediaHelpers';
import {CameraRig} from './MotionPrimitives';

const SPATIAL_WORDS = [
  {word: '(ZERO)', start: 2, x: '14%', y: '34%', size: 58},
  {word: 'dating', start: 8, x: '68%', y: '20%', size: 34},
  {word: 'drama.', start: 14, x: '20%', y: '56%', size: 38},
  {word: '(ZERO)', start: 20, x: '74%', y: '42%', size: 52},
  {word: 'crypto', start: 26, x: '60%', y: '62%', size: 36},
  {word: 'bros.', start: 32, x: '78%', y: '72%', size: 40},
];

const POLAROID_CARDS = [
  {
    src: MEDIA.siteBiryaniFloor,
    label: 'BIRYANI & BOARD GAMES',
    left: 240,
    delay: 36,
    rotate: -2,
  },
  {
    src: MEDIA.nayaabAppUi,
    label: 'NO "LET\'S CATCH UP" LIES',
    left: 740,
    delay: 46,
    rotate: 1,
  },
  {
    src: MEDIA.povChaiGlass,
    label: 'FILTER KAAPI WALKS',
    left: 1240,
    delay: 56,
    rotate: 2,
  },
];

/**
 * Beat 4 (9.2s - 12.8s): Recreates Strips D & E:
 * - Spatial words accumulate across negative space with size hierarchy
 * - Polaroid cards stagger in sequentially (10f apart) with crisp bounce
 */
export const SpatialPolaroids: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Soft fade on spatial constellation once cards stack up
  const wordsOpacity = interpolate(frame, [50, 62], [1, 0.25], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <CameraRig snapFrom={1.12} snapFrames={6} zoomFrom={1.0} zoomTo={1.08} handheld={1.1}>
        <MediaFrame
          src={MEDIA.clipFriendsHug}
          warmGrade
          scaleFrom={1.0}
          scaleTo={1.06}
          objectPosition="center 35%"
        />
      </CameraRig>
      <EditorialVignette />

      {/* Accumulating spatial constellation */}
      <AbsoluteFill style={{opacity: wordsOpacity, pointerEvents: 'none'}}>
        {SPATIAL_WORDS.map((item) => {
          if (frame < item.start) return null;
          const pop = spring({
            frame: frame - item.start,
            fps,
            config: {damping: 14, stiffness: 280},
          });
          return (
            <div
              key={`${item.word}-${item.start}`}
              style={{
                position: 'absolute',
                left: item.x,
                top: item.y,
                fontFamily: FONTS.body,
                fontSize: item.size,
                fontWeight: item.word.startsWith('(') ? 600 : 500,
                color: COLORS.white,
                textShadow: '0 2px 14px rgba(0,0,0,0.75)',
                transform: `scale(${0.82 + pop * 0.18})`,
              }}
            >
              {item.word}
            </div>
          );
        })}
      </AbsoluteFill>

      {/* Sequential staggered pop-up cards (1 -> 2 -> 3) */}
      {POLAROID_CARDS.map((card) => {
        if (frame < card.delay) return null;
        const up = spring({
          frame: frame - card.delay,
          fps,
          config: {damping: 13, stiffness: 165},
        });
        const translateY = interpolate(up, [0, 1], [500, 0]);
        return (
          <div
            key={card.label}
            style={{
              position: 'absolute',
              left: card.left,
              bottom: 72,
              width: 440,
              transform: `translateY(${translateY}px) rotate(${card.rotate}deg)`,
              borderRadius: 18,
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0,0,0,0.58)',
              backgroundColor: COLORS.white,
            }}
          >
            <div style={{width: '100%', height: 290, overflow: 'hidden'}}>
              <Img
                src={staticFile(card.src)}
                style={{width: '100%', height: '100%', objectFit: 'cover'}}
              />
            </div>
            <div
              style={{
                backgroundColor: COLORS.white,
                color: COLORS.nayaabBlack,
                fontFamily: FONTS.heading,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                padding: '16px 20px',
                textAlign: 'center',
              }}
            >
              {card.label}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
