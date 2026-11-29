import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { loadFont as loadRoboto } from '@remotion/google-fonts/Roboto';
import { loadFont as loadDancingScript } from '@remotion/google-fonts/DancingScript';
import { SCENES } from './timeline';
import { SearchScene } from './components/SearchScene';
import { NayaabFeedDiscovery, NayaabHabitMontage } from './components/NayaabFeed';
import { VibeCheckUI } from './components/VibeCheckUI';
import { ComicChatScene, PayoffChatScene } from './components/NayaabChat';
import { VouchModal } from './components/VouchModal';
import { HostTurnUI } from './components/HostTurnUI';
import { EndCard } from './components/EndCard';

loadRoboto('normal', { weights: ['400', '500', '700', '900'], subsets: ['latin'] });
loadDancingScript('normal', { weights: ['700'], subsets: ['latin'] });

export const NayaabAd: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#FFFFFF' }}>
      <Audio src={staticFile('audio/master.wav')} />

      {/* Scenes 1–4a: Search Hook, Wrong Fits, Discovery typing (0..365) */}
      <Sequence from={0} durationInFrames={365}>
        <SearchScene />
      </Sequence>

      {/* Scene 4b: Nayaab Monochrome Feed Discovery (365..450) */}
      <Sequence from={365} durationInFrames={85}>
        <NayaabFeedDiscovery />
      </Sequence>

      {/* Scene 5: Event Detail + Host Vibe Check + Approval (450..600) */}
      <Sequence from={SCENES.vibeCheck.start} durationInFrames={150}>
        <VibeCheckUI />
      </Sequence>

      {/* Scene 6: Comic Relief Group Chat (600..720) */}
      <Sequence from={SCENES.comicChat.start} durationInFrames={120}>
        <ComicChatScene />
      </Sequence>

      {/* Scene 7a: Vouch Screen (720..810) */}
      <Sequence from={720} durationInFrames={90}>
        <VouchModal />
      </Sequence>

      {/* Scene 7b: Weekend Habit Montage (810..900) */}
      <Sequence from={810} durationInFrames={90}>
        <NayaabHabitMontage />
      </Sequence>

      {/* Scenes 8 & 9: Dark Mode CREATE Hesitation + Host Accept Flow (900..1230) */}
      <Sequence from={SCENES.hesitation.start} durationInFrames={330}>
        <HostTurnUI />
      </Sequence>

      {/* Scene 10: Uncropped 3:4 Memories + Payoff Chat during Silence Drop (1230..1410) */}
      <Sequence from={SCENES.payoff.start} durationInFrames={180}>
        <PayoffChatScene />
      </Sequence>

      {/* Scene 11: Cycling Nayaab / ನಯಾಬ್ Brand Resolve (1410..1560) */}
      <Sequence from={SCENES.endCard.start} durationInFrames={150}>
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};
