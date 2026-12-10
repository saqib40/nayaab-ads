import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {BEATS, COLORS} from './data/timeline';
import {PaperCollageIntro} from './components/PaperCollageIntro';
import {FramedBroll} from './components/FramedBroll';
import {GradientStatementCard} from './components/GradientStatementCard';
import {SpatialPolaroids} from './components/SpatialPolaroids';
import {ItalicSerifCard} from './components/ItalicSerifCard';
import {StripAndEditorialSplit} from './components/StripAndEditorialSplit';
import {BlackoutReset} from './components/BlackoutReset';
import {DepthImpactScene} from './components/DepthImpactScene';
import {RapidMontage} from './components/RapidMontage';
import {TactileAndAnchor} from './components/TactileAndAnchor';
import {BrandedOutroCard} from './components/BrandedOutroCard';
import {FilmGrainOverlay} from './components/MediaHelpers';
import {FilmFlashOverlay} from './components/MotionPrimitives';

export interface NayaabAdProps {
  showBeatHud?: boolean;
  bgmFile?: string;
  bgmVolume?: number;
}

const SCENE_MAP: Array<{
  beat: (typeof BEATS)[keyof typeof BEATS];
  Component: React.FC;
}> = [
  {beat: BEATS.introCollage, Component: PaperCollageIntro},
  {beat: BEATS.framedBroll, Component: FramedBroll},
  {beat: BEATS.gradientStatement, Component: GradientStatementCard},
  {beat: BEATS.spatialPolaroids, Component: SpatialPolaroids},
  {beat: BEATS.italicSerifCard, Component: ItalicSerifCard},
  {beat: BEATS.stripAndSplit, Component: StripAndEditorialSplit},
  {beat: BEATS.blackoutReset, Component: BlackoutReset},
  {beat: BEATS.depthImpact, Component: DepthImpactScene},
  {beat: BEATS.rapidMontage, Component: RapidMontage},
  {beat: BEATS.tactileAnchor, Component: TactileAndAnchor},
  {beat: BEATS.outroCard, Component: BrandedOutroCard},
];

export const NayaabAd: React.FC<NayaabAdProps> = ({
  showBeatHud = false,
  bgmFile = '',
  bgmVolume = 0.85,
}) => {
  const frame = useCurrentFrame();

  const activeBeat =
    Object.values(BEATS).find(
      (b) => frame >= b.from && frame < b.from + b.durationInFrames,
    ) ?? BEATS.introCollage;

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.nayaabBlack}}>
      {bgmFile ? <Audio src={staticFile(bgmFile)} volume={bgmVolume} /> : null}

      {SCENE_MAP.map(({beat, Component}) => (
        <Sequence
          key={beat.id}
          name={beat.label}
          from={beat.from}
          durationInFrames={beat.durationInFrames}
        >
          <Component />
        </Sequence>
      ))}

      {/* Film light-burn transitions matching reference Strips A & H */}
      <FilmFlashOverlay startFrame={84} endFrame={102} tone="magenta-gold" />
      <FilmFlashOverlay startFrame={705} endFrame={724} tone="golden-white" />

      <FilmGrainOverlay showHud={showBeatHud} activeBeatLabel={activeBeat.label} />
    </AbsoluteFill>
  );
};
