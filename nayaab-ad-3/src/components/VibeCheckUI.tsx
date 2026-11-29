import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ArrowLeft, Calendar, CheckCircle2, Link2, Share2 } from 'lucide-react';
import { PERSONAS } from '../data/personas';
import { CameraRig, CameraKeyframe } from '../engine/CameraRig';
import { CursorLayer, CursorWaypoint } from '../engine/CursorLayer';
import { BorderRadius, LightColors, Shadows } from '../theme/nayaabTokens';
import { UserAvatar } from './UserAvatar';

/**
 * Scene 5 (local 0..150 -> global 450..600): Event Detail + Host Vibe Check
 */
export const VibeCheckUI: React.FC = () => {
  const frame = useCurrentFrame(); // 0..150
  const { fps } = useVideoConfig();

  const requested = frame >= 54;
  const approved = frame >= 100;

  const approvePop = spring({
    frame: Math.max(0, frame - 100),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  const keyframes: CameraKeyframe[] = [
    { frame: 0, scale: 1.18, x: 0, y: 0 },
    { frame: 54, scale: 1.26, x: 0, y: -3 },
    { frame: 98, scale: 1.26, x: 0, y: -3 },
    { frame: 122, scale: 1.56, x: 0, y: -12 },
    { frame: 150, scale: 1.62, x: 0, y: -13 },
  ];

  // Top-left coordinates inside 620px card:
  // Host card center ~ (240, 310); REQUEST TO JOIN button center ~ (310, 444)
  const waypoints: CursorWaypoint[] = [
    { frame: 0, x: 240, y: 270, opacity: 1 },
    { frame: 22, x: 230, y: 310, opacity: 1 }, // Pause briefly reading Host Vibe Check
    { frame: 50, x: 310, y: 426, opacity: 1 }, // Land dead-center on REQUEST TO JOIN
    { frame: 72, x: 310, y: 426, opacity: 1 },
    { frame: 88, x: 310, y: 426, opacity: 0 }, // Fade cursor smoothly before approval banner
  ];

  return (
    <CameraRig keyframes={keyframes} backgroundColor={LightColors.background}>
      <div
        style={{
          width: 620,
          backgroundColor: LightColors.background,
          border: `1.5px solid ${LightColors.border}`,
          borderRadius: 22,
          padding: '24px 28px 26px',
          boxShadow: Shadows.cardElevated,
          fontFamily: 'Roboto, sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <ArrowLeft size={22} color={LightColors.text} />
          <Share2 size={20} color={LightColors.text} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <span
            style={{
              padding: '4px 10px',
              borderRadius: BorderRadius.md,
              backgroundColor: LightColors.pillBg,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.1,
              textTransform: 'uppercase',
            }}
          >
            OPEN
          </span>
          {approved && (
            <span
              style={{
                padding: '4px 10px',
                borderRadius: BorderRadius.md,
                backgroundColor: LightColors.primary,
                color: '#FFFFFF',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 1,
                transform: `scale(${interpolate(approvePop, [0, 1], [0.85, 1])})`,
              }}
            >
              YOU&apos;RE GOING
            </span>
          )}
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 900,
            color: LightColors.text,
            letterSpacing: -0.3,
            marginBottom: 16,
          }}
        >
          FRIDAY BOARD GAME NIGHT
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            paddingBottom: 16,
            marginBottom: 16,
            borderBottom: `1px solid ${LightColors.borderSubtle}`,
            fontSize: 14.5,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: LightColors.accent }}>Date &amp; Time</span>
            <span style={{ fontWeight: 500, color: LightColors.text }}>Fri · 7:30 PM</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: LightColors.accent }}>Location</span>
            <span style={{ fontWeight: 700, color: LightColors.text }}>
              {approved ? 'Third Wave, 27th Main, HSR' : 'HSR Layout · Exact spot hidden'}
            </span>
          </div>
        </div>

        <div
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: 1.2,
            color: LightColors.accent,
            marginBottom: 10,
          }}
        >
          HOST · VIBE CHECK
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 16,
            borderRadius: BorderRadius.lg,
            border: `1px solid ${LightColors.borderSubtle}`,
            backgroundColor: LightColors.surface,
            marginBottom: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <UserAvatar persona={PERSONAS.ananya} size={56} />
            <div>
              <div style={{ fontSize: 17, fontWeight: 900, color: LightColors.text }}>
                {PERSONAS.ananya.name}
              </div>
              <div style={{ fontSize: 13, color: LightColors.accent }}>
                {PERSONAS.ananya.handle}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginTop: 5,
                  fontSize: 12,
                  fontWeight: 500,
                  color: LightColors.text,
                }}
              >
                <Link2 size={13} />
                <span>Instagram · Spotify · 14 Vouches</span>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: LightColors.text }}>14</div>
            <div style={{ fontSize: 11, color: LightColors.accent }}>Vouches</div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 18,
            fontSize: 13.5,
            color: LightColors.accent,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Calendar size={14} />
            4 / 6 guests · 2 spots left
          </span>
          <span style={{ fontWeight: 500, color: LightColors.text }}>Tap to see who&apos;s joining</span>
        </div>

        {!approved ? (
          <div
            style={{
              backgroundColor: requested ? LightColors.surfaceMuted : LightColors.primary,
              color: requested ? LightColors.text : '#FFFFFF',
              border: `1.5px solid ${LightColors.primary}`,
              borderRadius: BorderRadius.md,
              padding: '15px 20px',
              textAlign: 'center',
              fontSize: 14.5,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            {requested ? 'SENDING REQUEST...' : 'REQUEST TO JOIN'}
          </div>
        ) : (
          <div
            style={{
              backgroundColor: LightColors.primary,
              color: '#FFFFFF',
              borderRadius: BorderRadius.md,
              padding: '15px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              fontSize: 16,
              fontWeight: 900,
              transform: `scale(${interpolate(approvePop, [0, 1], [0.92, 1])})`,
            }}
          >
            <CheckCircle2 size={20} />
            Approved · Location unlocked
          </div>
        )}

        <CursorLayer waypoints={waypoints} clickFrames={[54]} origin="top-left" />
      </div>
    </CameraRig>
  );
};
