import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COLORS} from '../data/timeline';
import {FONTS} from '../fonts';

export interface MediaFrameProps {
  src: string;
  bw?: boolean;
  warmGrade?: boolean;
  scaleFrom?: number;
  scaleTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  objectPosition?: string;
  startFrom?: number;
  style?: React.CSSProperties;
}

/**
 * Renders either a video clip (OffthreadVideo) or photo (Img) with uniform
 * Ken Burns motion and editorial color grading (B&W or warm tungsten film look).
 */
export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  bw = false,
  warmGrade = false,
  scaleFrom = 1.0,
  scaleTo = 1.06,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  objectPosition = 'center center',
  startFrom = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(progress, [0, 1], [scaleFrom, scaleTo]);
  const tx = interpolate(progress, [0, 1], [panXFrom, panXTo]);
  const ty = interpolate(progress, [0, 1], [panYFrom, panYTo]);

  const filter = bw
    ? 'grayscale(100%) contrast(1.12) brightness(0.96)'
    : warmGrade
      ? 'contrast(1.06) saturate(1.15) sepia(0.14) brightness(0.95)'
      : 'contrast(1.04) saturate(1.08)';

  const mediaStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition,
    transform: `scale(${scale}) translate(${tx}px, ${ty}px)`,
    filter,
    ...style,
  };

  const isVideo = src.toLowerCase().endsWith('.mp4') || src.toLowerCase().endsWith('.mov');
  const resolved = staticFile(src);

  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#111'}}>
      {isVideo ? (
        <OffthreadVideo src={resolved} muted startFrom={startFrom} style={mediaStyle} />
      ) : (
        <Img src={resolved} style={mediaStyle} />
      )}
      {warmGrade && !bw && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(circle at center, rgba(255,165,80,0.08) 0%, rgba(18,10,4,0.28) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export const PaperCanvas: React.FC<{children: React.ReactNode}> = ({children}) => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, ${COLORS.paperLight} 35%, ${COLORS.paperEdge} 100%)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const EditorialVignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.36) 100%)',
      pointerEvents: 'none',
    }}
  />
);

export const FilmGrainOverlay: React.FC<{showHud?: boolean; activeBeatLabel?: string}> = ({
  showHud = false,
  activeBeatLabel,
}) => {
  const frame = useCurrentFrame();
  // Shift background pattern each frame for authentic 24fps organic film grain
  const offsetX = (frame * 37) % 200;
  const offsetY = (frame * 71) % 200;

  return (
    <>
      <AbsoluteFill
        style={{
          opacity: 0.045,
          pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundPosition: `${offsetX}px ${offsetY}px`,
          mixBlendMode: 'overlay',
        }}
      />
      {showHud && activeBeatLabel && (
        <div
          style={{
            position: 'absolute',
            top: 22,
            left: 26,
            backgroundColor: 'rgba(17,17,17,0.78)',
            color: '#fff',
            fontFamily: FONTS.body,
            fontSize: 18,
            fontWeight: 600,
            padding: '8px 14px',
            borderRadius: 8,
            border: '1px solid rgba(255,255,255,0.2)',
            letterSpacing: '0.02em',
          }}
        >
          {activeBeatLabel} · f{frame}
        </div>
      )}
    </>
  );
};
