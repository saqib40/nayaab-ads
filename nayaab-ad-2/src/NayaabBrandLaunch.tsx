import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { SCENE_FRAMES } from './theme';
import { Scene01LogoIntro } from './scenes/Scene01LogoIntro';
import { Scene02NewLook } from './scenes/Scene02NewLook';
import { Scene03LogoGrid } from './scenes/Scene03LogoGrid';
import { Scene04Palette } from './scenes/Scene04Palette';
import { Scene05Typography } from './scenes/Scene05Typography';
import { Scene06Witnesses } from './scenes/Scene06Witnesses';
import { Scene07Perception } from './scenes/Scene07Perception';
import { Scene08DeployOdometer } from './scenes/Scene08DeployOdometer';
import { Scene09TableClaim } from './scenes/Scene09TableClaim';
import { Scene10ZeroAlgorithms } from './scenes/Scene10ZeroAlgorithms';
import { Scene11Quadrants } from './scenes/Scene11Quadrants';
import { Scene12EngineeredToLeave } from './scenes/Scene12EngineeredToLeave';
import { Scene13VerifiedCoords } from './scenes/Scene13VerifiedCoords';
import { Scene14KannadaCoffee } from './scenes/Scene14KannadaCoffee';
import { Scene15NewUILiveChat } from './scenes/Scene15NewUILiveChat';
import { Scene16Finale } from './scenes/Scene16Finale';

export const NayaabBrandLaunch: React.FC = () => {
  return (
    <AbsoluteFill>
      <Audio src={staticFile('audio.mp3')} />

      <Sequence from={SCENE_FRAMES.s01Start} durationInFrames={SCENE_FRAMES.s01End - SCENE_FRAMES.s01Start}>
        <Scene01LogoIntro />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s02Start} durationInFrames={SCENE_FRAMES.s02End - SCENE_FRAMES.s02Start}>
        <Scene02NewLook />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s03Start} durationInFrames={SCENE_FRAMES.s03End - SCENE_FRAMES.s03Start}>
        <Scene03LogoGrid />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s04Start} durationInFrames={SCENE_FRAMES.s04End - SCENE_FRAMES.s04Start}>
        <Scene04Palette />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s05Start} durationInFrames={SCENE_FRAMES.s05End - SCENE_FRAMES.s05Start}>
        <Scene05Typography />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s06Start} durationInFrames={SCENE_FRAMES.s06End - SCENE_FRAMES.s06Start}>
        <Scene06Witnesses />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s07Start} durationInFrames={SCENE_FRAMES.s07End - SCENE_FRAMES.s07Start}>
        <Scene07Perception />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s08Start} durationInFrames={SCENE_FRAMES.s08End - SCENE_FRAMES.s08Start}>
        <Scene08DeployOdometer />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s09Start} durationInFrames={SCENE_FRAMES.s09End - SCENE_FRAMES.s09Start}>
        <Scene09TableClaim />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s10Start} durationInFrames={SCENE_FRAMES.s10End - SCENE_FRAMES.s10Start}>
        <Scene10ZeroAlgorithms />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s11Start} durationInFrames={SCENE_FRAMES.s11End - SCENE_FRAMES.s11Start}>
        <Scene11Quadrants />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s12Start} durationInFrames={SCENE_FRAMES.s12End - SCENE_FRAMES.s12Start}>
        <Scene12EngineeredToLeave />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s13Start} durationInFrames={SCENE_FRAMES.s13End - SCENE_FRAMES.s13Start}>
        <Scene13VerifiedCoords />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s14Start} durationInFrames={SCENE_FRAMES.s14End - SCENE_FRAMES.s14Start}>
        <Scene14KannadaCoffee />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s15Start} durationInFrames={SCENE_FRAMES.s15End - SCENE_FRAMES.s15Start}>
        <Scene15NewUILiveChat />
      </Sequence>

      <Sequence from={SCENE_FRAMES.s16Start} durationInFrames={SCENE_FRAMES.s16End - SCENE_FRAMES.s16Start}>
        <Scene16Finale />
      </Sequence>
    </AbsoluteFill>
  );
};
