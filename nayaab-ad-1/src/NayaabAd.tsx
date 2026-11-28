import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { Audio } from '@remotion/media';
import { s } from './theme';
import { Act1OpeningPolygons } from './scenes/Act1OpeningPolygons';
import { Act2AppsAbundance } from './scenes/Act2AppsAbundance';
import { Act3DarkCourage } from './scenes/Act3DarkCourage';
import { Act4FourBeatsAndWorkaround } from './scenes/Act4FourBeatsAndWorkaround';
import { Act5FourteenMillion } from './scenes/Act5FourteenMillion';
import { Act6Finale } from './scenes/Act6Finale';

export const NayaabAd: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Audio src={staticFile('audio_56s.mp3')} />

      {/* Act 1 -> Act 2 handoff at 5.5s */}
      {frame < s(5.5) && <Act1OpeningPolygons />}
      {frame >= s(5.5) && frame < s(13.2) && <Act2AppsAbundance />}

      {/* Act 3 enters at 12.62s ONLY AFTER Act 2 exits completely off bottom */}
      {frame >= s(12.62) && frame < s(20.1) && <Act3DarkCourage />}

      {/* Act 4 inverts cleanly on center dot at 20.1s */}
      {frame >= s(20.1) && frame < s(29.0) && <Act4FourBeatsAndWorkaround />}

      {/* Act 5 expands dark circle to fill entire screen by 41.75s */}
      {frame >= s(29.0) && frame < s(41.75) && <Act5FourteenMillion />}

      {/* Act 6 continues seamlessly inside dark screen at 41.75s -> 56.0s */}
      {frame >= s(41.75) && <Act6Finale />}
    </AbsoluteFill>
  );
};
