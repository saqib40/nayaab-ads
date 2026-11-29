import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { loadFont as loadRoboto } from '@remotion/google-fonts/Roboto';
import { loadFont as loadDancingScript } from '@remotion/google-fonts/DancingScript';
import { MobileCalendarMontage, MobileCalendarPayoff } from './components/MobilePhoneCalendar';
import { MobileAppDeckStage } from './components/MobilePhoneNayaab';
import { CalendarEndCard } from './components/CalendarEndCard';

loadRoboto('normal', { weights: ['400', '500', '700', '900'], subsets: ['latin'] });
loadDancingScript('normal', { weights: ['700'], subsets: ['latin'] });

export const NayaabCalendarAd: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F3F3F5' }}>
      <Audio src={staticFile('audio/calendar_master.wav')} />

      {/* 0..434 (0s..14.47s): Fast-paced 6-Month Calendar Montage -> Month 6 Silence */}
      <Sequence from={0} durationInFrames={434}>
        <MobileCalendarMontage />
      </Sequence>

      {/* 434..612 (14.47s..20.4s): Seamless Overlapping App Switcher + Nayaab Feed & Event Detail + Return Swipe */}
      <Sequence from={434} durationInFrames={178}>
        <MobileAppDeckStage />
      </Sequence>

      {/* 612..810 (20.4s..27.0s): iOS Push Notification (f=630) -> Coffee + Laundry to Mon + Explore ✓ */}
      <Sequence from={612} durationInFrames={198}>
        <MobileCalendarPayoff />
      </Sequence>

      {/* 810..900 (27s..30s): High-contrast Dark End Card */}
      <Sequence from={810} durationInFrames={90}>
        <CalendarEndCard />
      </Sequence>
    </AbsoluteFill>
  );
};
