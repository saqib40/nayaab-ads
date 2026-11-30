import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {MicroHud} from '../components/MicroHud';
import {SteppedWords} from '../components/SteppedWords';
import {FONT_SANS} from '../styles/fonts';

const MAT_PAD = 32;

const FramedMat: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{backgroundColor: '#ffffff', padding: MAT_PAD}}>
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: '#0c161a',
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

const ZoomPhoto: React.FC<{
  src: string;
  durationInFrames: number;
  fromScale?: number;
  toScale?: number;
  objectPosition?: string;
  filter?: string;
}> = ({
  src,
  durationInFrames,
  fromScale = 1.0,
  toScale = 1.06,
  objectPosition = '50% 50%',
  filter,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [fromScale, toScale], {
    extrapolateRight: 'clamp',
  });
  return (
    <Img
      src={staticFile(src)}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition,
        transform: `scale(${scale})`,
        filter,
      }}
    />
  );
};

/**
 * Part 1 (0.00s - 12.07s, frames 0..362):
 * Tone montage + Kerala split shots + full-bleed hero Kerala reveal.
 */
export const ToneMontage: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
      {/* SHOT 1 (0..78): Framed full-bleed canopy -> Marari coast + "The journey is never done" */}
      <Sequence from={0} durationInFrames={79}>
        <FramedMat>
          {frame < 21 ? (
            <OffthreadVideo
              src={staticFile('media/videos/VID-20261123-WA0284.mp4')}
              startFrom={15}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '85% 15%',
                transform: 'scale(1.38)',
                filter: 'saturate(1.08) contrast(1.05)',
              }}
            />
          ) : (
            <OffthreadVideo
              src={staticFile('media/videos/VID-20261123-WA0272.mp4')}
              startFrom={25}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 24%',
                transform: 'scale(1.05)',
              }}
            />
          )}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.12) 50%, rgba(0,0,0,0.28) 100%)',
            }}
          />
        </FramedMat>
        <SteppedWords
          words={[
            {text: 'The', xPercent: 40, yPercent: 21, startFrame: 0},
            {text: 'journey', xPercent: 46, yPercent: 31, startFrame: 8},
            {text: 'is', xPercent: 38.5, yPercent: 47.5, startFrame: 16},
            {text: 'never', xPercent: 51.5, yPercent: 66.5, startFrame: 26},
            {text: 'done', xPercent: 60.2, yPercent: 76.5, startFrame: 34},
          ]}
        />
        <MicroHud
          topLeft="7"
          topCenter="Tone"
          bottomLeft="A"
          bottomCenter="Honest"
        />
      </Sequence>

      {/* SHOT 2 (79..111): Asymmetric split on white */}
      <Sequence from={79} durationInFrames={33}>
        <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
          <div
            style={{
              position: 'absolute',
              left: '10.4%',
              top: '30.5%',
              width: '29.7%',
              height: '39.4%',
              overflow: 'hidden',
            }}
          >
            <ZoomPhoto
              src="media/photos/IMG-20261123-WA0257.jpg"
              durationInFrames={33}
              objectPosition="50% 55%"
            />
          </div>
          <div
            style={{
              position: 'absolute',
              left: '50.5%',
              top: '2%',
              width: '47.6%',
              height: '96%',
              overflow: 'hidden',
            }}
          >
            <ZoomPhoto
              src="media/photos/IMG-20261123-WA0023.jpg"
              durationInFrames={33}
              fromScale={1.03}
              toScale={1.08}
              objectPosition="50% 42%"
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 3 (112..145): Framed ocean horizon + "Shore to palm backwater to sea" */}
      <Sequence from={112} durationInFrames={34}>
        <FramedMat>
          <OffthreadVideo
            src={staticFile('media/videos/VID-20261123-WA0288.mp4')}
            startFrom={170}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 16%',
              transform: 'scale(1.04)',
              filter: 'sepia(0.1) saturate(1.1) contrast(1.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(18, 12, 8, 0.24)',
            }}
          />
        </FramedMat>
        <SteppedWords
          words={[
            {text: 'Shore', xPercent: 3.5, yPercent: 48, startFrame: 0},
            {text: 'to', xPercent: 20.5, yPercent: 38, startFrame: 3},
            {text: 'palm', xPercent: 30, yPercent: 50, startFrame: 6},
            {text: 'backwater', xPercent: 47, yPercent: 28, startFrame: 10},
            {text: 'to', xPercent: 70, yPercent: 50, startFrame: 14},
            {text: 'sea', xPercent: 89, yPercent: 48, startFrame: 18},
          ]}
        />
        <MicroHud
          topLeft="7"
          topCenter="Tone"
          bottomLeft="B"
          bottomCenter="Humble"
        />
      </Sequence>

      {/* SHOT 4 (146..171): Centered 16:9 landscape video on white */}
      <Sequence from={146} durationInFrames={26}>
        <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
          <div
            style={{
              position: 'absolute',
              left: '22%',
              top: '25.5%',
              width: '56%',
              height: '49%',
              overflow: 'hidden',
            }}
          >
            <OffthreadVideo
              src={staticFile('media/videos/VID-20261123-WA0331.mp4')}
              startFrom={40}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 5 (172..213): Balanced two-frame diagonal composition */}
      <Sequence from={172} durationInFrames={42}>
        <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
          <div
            style={{
              position: 'absolute',
              left: '1.5%',
              top: '14%',
              width: '55%',
              height: '83%',
              overflow: 'hidden',
            }}
          >
            <ZoomPhoto
              src="media/photos/IMG-20261123-WA0105.jpg"
              durationInFrames={42}
              objectPosition="50% 35%"
            />
          </div>
          <div
            style={{
              position: 'absolute',
              left: '58.5%',
              top: '3%',
              width: '40%',
              height: '66%',
              overflow: 'hidden',
            }}
          >
            <OffthreadVideo
              src={staticFile('media/videos/VID-20261123-WA0284.mp4')}
              startFrom={30}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '82% 40%',
                transform: 'scale(1.18)',
              }}
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 6 (214..265): Framed palm railway walk + stepped diagonal words */}
      <Sequence from={214} durationInFrames={52}>
        <FramedMat>
          <OffthreadVideo
            src={staticFile('media/videos/VID-20261123-WA0278.mp4')}
            startFrom={0}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 18%',
              transform: 'scale(1.04)',
              filter: 'contrast(1.06) brightness(0.84)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(135deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.12) 50%, rgba(0,0,0,0.34) 100%)',
            }}
          />
        </FramedMat>
        <SteppedWords
          words={[
            {text: "God's", xPercent: 10.7, yPercent: 18, startFrame: 0},
            {text: 'own', xPercent: 17.2, yPercent: 35.5, startFrame: 6},
            {text: 'country', xPercent: 30, yPercent: 35.5, startFrame: 11},
            {text: 'where', xPercent: 40, yPercent: 47, startFrame: 16},
            {text: 'every', xPercent: 51, yPercent: 55.2, startFrame: 21},
            {text: 'mile', xPercent: 60, yPercent: 67, startFrame: 27},
            {text: 'feels', xPercent: 69.5, yPercent: 67, startFrame: 33},
            {text: 'alive', xPercent: 79.5, yPercent: 75, startFrame: 39},
          ]}
        />
        <MicroHud
          topLeft="7"
          topCenter="Tone"
          bottomLeft="C"
          bottomCenter="Empathic"
        />
      </Sequence>

      {/* SHOT 7 (266..277): Left half portrait */}
      <Sequence from={266} durationInFrames={12}>
        <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
          <div
            style={{
              position: 'absolute',
              left: '1.5%',
              top: '2%',
              width: '47.4%',
              height: '95%',
              overflow: 'hidden',
            }}
          >
            <ZoomPhoto
              src="media/photos/IMG-20261123-WA0263.jpg"
              durationInFrames={12}
              fromScale={1.0}
              toScale={1.04}
              objectPosition="50% 35%"
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 8 (278..303): Twin side-by-side videos */}
      <Sequence from={278} durationInFrames={26}>
        <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
          <div
            style={{
              position: 'absolute',
              left: '1.5%',
              top: '2%',
              width: '47.5%',
              height: '96%',
              overflow: 'hidden',
            }}
          >
            <OffthreadVideo
              src={staticFile('media/videos/VID-20261123-WA0272.mp4')}
              startFrom={45}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 45%',
              }}
            />
          </div>
          <div
            style={{
              position: 'absolute',
              left: '51%',
              top: '2%',
              width: '47.5%',
              height: '96%',
              overflow: 'hidden',
            }}
          >
            <OffthreadVideo
              src={staticFile('media/videos/VID-20261123-WA0311.mp4')}
              startFrom={25}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 50%',
              }}
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 9 (304..328): Centered square portrait looking over backwaters */}
      <Sequence from={304} durationInFrames={25}>
        <AbsoluteFill
          style={{
            backgroundColor: '#ffffff',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: 570,
              height: 635,
              overflow: 'hidden',
            }}
          >
            <ZoomPhoto
              src="media/photos/IMG-20261123-WA0060.jpg"
              durationInFrames={25}
              fromScale={1.0}
              toScale={1.05}
              objectPosition="50% 45%"
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SHOT 10 (329..362): Full-bleed edge-to-edge hero "Kerala" reveal */}
      <Sequence from={329} durationInFrames={34}>
        <AbsoluteFill style={{backgroundColor: '#0e181d'}}>
          <ZoomPhoto
            src="media/photos/IMG-20261123-WA0257.jpg"
            durationInFrames={34}
            fromScale={1.04}
            toScale={1.11}
            objectPosition="50% 48%"
            filter="brightness(0.72) contrast(1.08) saturate(1.05)"
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.42) 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_SANS,
              fontSize: 136,
              fontWeight: 600,
              letterSpacing: '-0.035em',
              color: '#ffffff',
            }}
          >
            Kerala
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
