import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {COLORS, MEDIA} from '../data/timeline';
import {FONTS} from '../fonts';
import {EditorialVignette, MediaFrame} from './MediaHelpers';
import {CameraRig} from './MotionPrimitives';

const CUTS = [
  {src: MEDIA.povChaiGlass, tag: 'HSR', dur: 19, pos: 'center center', tilt: -1.4},
  {src: MEDIA.siteParkLaugh, tag: 'KORAMANGALA', dur: 19, pos: 'center 25%', tilt: 1.4},
  {src: MEDIA.clipNightRide, tag: 'INDIRANAGAR', dur: 20, pos: 'center 40%', tilt: -1.1},
  {src: MEDIA.nightChaiCrowd, tag: 'TONIGHT', dur: 19, pos: 'center 55%', tilt: 1.2},
];

/**
 * Beat 9 (22.8s - 26.0s): Rapid-fire ~0.8s/cut montage with aggressive snap-zooms
 * and alternating micro-tilt on every cut (Strip G).
 */
export const RapidMontage: React.FC = () => {
  const frame = useCurrentFrame();

  let elapsed = 0;
  let cutIndex = 0;
  for (let i = 0; i < CUTS.length; i++) {
    if (frame >= elapsed) cutIndex = i;
    elapsed += CUTS[i].dur;
  }

  const cutStart = CUTS.slice(0, cutIndex).reduce((s, c) => s + c.dur, 0);
  const localFrame = frame - cutStart;
  const active = CUTS[cutIndex];

  const snapZoom = interpolate(localFrame, [0, 6], [1.22, 1.02], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tilt = interpolate(localFrame, [0, 8], [active.tilt, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pillScale = interpolate(localFrame, [0, 5], [0.8, 1.0], {
    easing: Easing.out(Easing.back(1.8)),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <CameraRig
        key={active.src}
        snapFrom={snapZoom}
        snapFrames={6}
        zoomFrom={1.02}
        zoomTo={1.08}
        tiltDeg={tilt}
        handheld={1.5}
      >
        <MediaFrame
          src={active.src}
          warmGrade
          scaleFrom={1.04}
          scaleTo={1.0}
          objectPosition={active.pos}
        />
      </CameraRig>
      <EditorialVignette />

      <div
        style={{
          position: 'absolute',
          bottom: 90,
          left: 110,
          fontFamily: FONTS.heading,
          fontSize: 44,
          fontWeight: 800,
          letterSpacing: '-0.02em',
          color: COLORS.white,
          backgroundColor: 'rgba(17,17,17,0.78)',
          padding: '10px 24px',
          borderRadius: 999,
          border: `2px solid ${COLORS.nayaabOrange}`,
          transform: `scale(${pillScale})`,
        }}
      >
        {active.tag}
      </div>
    </AbsoluteFill>
  );
};
