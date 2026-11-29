import React from 'react';
import { Composition } from 'remotion';
import { NayaabAd } from './NayaabAd';
import { NayaabCalendarAd } from './NayaabCalendarAd';
import { FPS, TOTAL_FRAMES } from './timeline';
import calData from './calendarTimelineData.json';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NayaabCalendar-9x16"
        component={NayaabCalendarAd}
        durationInFrames={calData.totalFrames}
        fps={calData.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="NayaabCalendar-16x9"
        component={NayaabCalendarAd}
        durationInFrames={calData.totalFrames}
        fps={calData.fps}
        width={1920}
        height={1080}
      />
      <Composition
        id="NayaabAd-16x9"
        component={NayaabAd}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
