import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {FONT_SANS} from '../styles/fonts';

export interface WordItem {
  text: string;
  xPercent: number;
  yPercent: number;
  startFrame: number;
}

interface SteppedWordsProps {
  words: WordItem[];
  fontSize?: number;
}

/**
 * Renders stepped/scattered words that appear sequentially on beat.
 */
export const SteppedWords: React.FC<SteppedWordsProps> = ({
  words,
  fontSize = 44,
}) => {
  const frame = useCurrentFrame();

  return (
    <>
      {words.map((w, idx) => {
        const opacity = interpolate(
          frame,
          [w.startFrame, w.startFrame + 4],
          [0, 1],
          {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
        );
        const translateY = interpolate(
          frame,
          [w.startFrame, w.startFrame + 5],
          [6, 0],
          {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
        );

        return (
          <div
            key={`${w.text}-${idx}`}
            style={{
              position: 'absolute',
              left: `${w.xPercent}%`,
              top: `${w.yPercent}%`,
              transform: `translateY(${translateY}px)`,
              opacity,
              fontFamily: FONT_SANS,
              fontSize,
              fontWeight: 500,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              textShadow: '0 2px 18px rgba(0,0,0,0.32)',
              whiteSpace: 'nowrap',
              zIndex: 40,
            }}
          >
            {w.text}
          </div>
        );
      })}
    </>
  );
};
