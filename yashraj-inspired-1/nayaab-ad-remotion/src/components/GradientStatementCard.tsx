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
import {CameraRig, PixelGlitchExit} from './MotionPrimitives';

/**
 * Beat 3 (6.8s - 9.2s): Recreates Strip C:
 * - Giant cobalt lines drop/snap down fast from top-oversized
 * - Circular head/momos cutout glides horizontally from left into the center of the text
 * - Exits on a 3-frame stepped RGB/pixel glitch cut
 */
export const GradientStatementCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const lines = [
    {text: 'bhai i just', start: 0},
    {text: 'want momos,', start: 8},
    {text: 'not a startup', start: 18},
    {text: 'co-founder!', start: 28},
  ];

  // Circular cutout slides from offscreen-left into the center-left of lines 2-3 (Strip C)
  const glide = spring({
    frame: frame - 10,
    fps,
    config: {damping: 14, stiffness: 140},
  });
  const circleX = interpolate(glide, [0, 1], [-320, 620]);
  const bobY = Math.sin(frame * 0.28) * 10;

  return (
    <PixelGlitchExit triggerFrom={55}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, ${COLORS.gradientCenter} 10%, ${COLORS.gradientEdge} 100%)`,
        }}
      >
        <CameraRig zoomFrom={1.0} zoomTo={1.06} handheld={0.65} pulseFrames={[0, 18, 28]}>
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Massive tight-leading cobalt blue headline */}
            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: 160,
                fontWeight: 800,
                lineHeight: 0.98,
                letterSpacing: '-0.035em',
                wordSpacing: '0.06em',
                color: COLORS.cobaltBlue,
                textAlign: 'center',
                maxWidth: 1620,
              }}
            >
              {lines.map((line) => {
                const visible = frame >= line.start;
                const local = Math.max(0, frame - line.start);
                const dropY = interpolate(local, [0, 5], [-85, 0], {
                  easing: Easing.out(Easing.exp),
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                const dropScale = interpolate(local, [0, 5], [1.14, 1.0], {
                  easing: Easing.out(Easing.exp),
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return (
                  <div
                    key={line.text}
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: `translateY(${dropY}px) scale(${dropScale})`,
                    }}
                  >
                    {line.text}
                  </div>
                );
              })}
            </div>

            {/* Floating circular cutout gliding into the middle of the text */}
            {frame >= 10 && (
              <div
                style={{
                  position: 'absolute',
                  left: circleX,
                  top: 410 + bobY,
                  width: 280,
                  height: 280,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '6px solid #111111',
                  boxShadow: '0 22px 55px rgba(0,0,0,0.38)',
                }}
              >
                <Img
                  src={staticFile(MEDIA.siteBiryaniFloor)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 35%',
                  }}
                />
              </div>
            )}
          </AbsoluteFill>
        </CameraRig>
      </AbsoluteFill>
    </PixelGlitchExit>
  );
};
