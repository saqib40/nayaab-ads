import React from 'react';
import { ArrowLeft, MapPin, Users } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PERSONAS } from '../data/personas';
import { CameraRig, CameraKeyframe } from '../engine/CameraRig';
import { CursorLayer, CursorWaypoint } from '../engine/CursorLayer';
import { BlinkingCaret, useTypedText } from '../engine/Typewriter';
import { BorderRadius, DarkColors, LightColors, Shadows } from '../theme/nayaabTokens';
import { UserAvatar } from './UserAvatar';

/**
 * Scenes 8 & 9 (local 0..330 -> global 900..1230)
 */
export const HostTurnUI: React.FC = () => {
  const frame = useCurrentFrame(); // 0..330
  const { fps } = useVideoConfig();

  const tHesitateIn = useTypedText('First time hosting', 18, 48, 'type');
  const tHesitateOut = useTypedText('First time hosting', 70, 88, 'backspace');
  const tTitle = useTypedText('Rooftop Chai & Board Games', 96, 136, 'type');

  const isHostDashboard = frame >= 175;
  const isDark = !isHostDashboard;
  const colors = isDark ? DarkColors : LightColors;

  let titleValue = '';
  let isTyping = false;
  if (frame < 70) {
    titleValue = tHesitateIn;
    isTyping = frame >= 18 && frame < 48;
  } else if (frame < 94) {
    titleValue = tHesitateOut;
    isTyping = frame >= 70 && frame < 88;
  } else {
    titleValue = tTitle;
    isTyping = frame >= 96 && frame < 136;
  }

  const approved1 = frame >= 218;
  const approved2 = frame >= 244;
  const approved3 = frame >= 270;
  const joinedCount = 3 + (approved1 ? 1 : 0) + (approved2 ? 1 : 0) + (approved3 ? 1 : 0);

  const keyframes: CameraKeyframe[] = [
    { frame: 0, scale: 1.24, x: 0, y: 2 },
    { frame: 75, scale: 1.44, x: 0, y: 4 },
    { frame: 105, scale: 1.22, x: 0, y: 0 },
    { frame: 174, scale: 1.28, x: 0, y: -4 },
    { frame: 175, scale: 1.22, x: 0, y: 0 },
    { frame: 295, scale: 1.38, x: 0, y: -5 },
  ];

  // Top-left inside 640px create form: PUBLISH EVENT center = (320, 344)
  const formWaypoints: CursorWaypoint[] = [
    { frame: 0, x: 320, y: 210, opacity: 0 },
    { frame: 140, x: 320, y: 255, opacity: 0 },
    { frame: 146, x: 320, y: 275, opacity: 1 },
    { frame: 164, x: 320, y: 325, opacity: 1 }, // Dead-center on PUBLISH EVENT
    { frame: 174, x: 320, y: 325, opacity: 1 },
  ];

  // Top-left inside 640px dashboard: Accept buttons centerX = 492; rows Y = 180, 258, 336
  const dashWaypoints: CursorWaypoint[] = [
    { frame: 175, x: 445, y: 150, opacity: 0 },
    { frame: 192, x: 470, y: 165, opacity: 1 },
    { frame: 214, x: 492, y: 180, opacity: 1 }, // Dead-center on Ananya Accept
    { frame: 224, x: 492, y: 180, opacity: 1 },
    { frame: 240, x: 492, y: 258, opacity: 1 }, // Dead-center on Arjun Accept
    { frame: 250, x: 492, y: 258, opacity: 1 },
    { frame: 266, x: 492, y: 336, opacity: 1 }, // Dead-center on Sneha Accept
    { frame: 330, x: 492, y: 336, opacity: 1 },
  ];

  const dashPop = spring({
    frame: Math.max(0, frame - 175),
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const requests = [
    { persona: PERSONAS.ananya, meta: '@ananya.blr · 14 Vouches', ok: approved1 },
    { persona: PERSONAS.arjun, meta: '@arjun.k · Bringing UNO', ok: approved2 },
    { persona: PERSONAS.sneha, meta: '@sneha_m · 11 Vouches', ok: approved3 },
  ];

  return (
    <CameraRig keyframes={keyframes} backgroundColor={colors.background}>
      {!isHostDashboard ? (
        <div
          style={{
            width: 640,
            backgroundColor: DarkColors.surface,
            border: `1.5px solid ${DarkColors.border}`,
            borderRadius: 22,
            padding: '26px 30px 30px',
            boxShadow: Shadows.darkCard,
            fontFamily: 'Roboto, sans-serif',
            position: 'relative',
          }}
        >
          <div style={{ marginBottom: 12 }}>
            <ArrowLeft size={22} color={DarkColors.text} />
          </div>
          <div
            style={{
              fontSize: 40,
              fontWeight: 900,
              color: DarkColors.text,
              lineHeight: 1.05,
              marginBottom: 24,
            }}
          >
            CREATE
          </div>

          <div style={{ marginBottom: 18 }}>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: 1.2,
                color: DarkColors.accent,
                marginBottom: 8,
              }}
            >
              EVENT TITLE
            </div>
            <div
              style={{
                border: `1.5px solid ${DarkColors.primary}`,
                borderRadius: BorderRadius.md,
                padding: '15px 18px',
                fontSize: 21,
                fontWeight: 500,
                color: DarkColors.text,
                minHeight: 58,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span>
                {titleValue}
                <BlinkingCaret color={DarkColors.primary} height={24} alwaysOnWhileTyping={isTyping} />
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, marginBottom: 26 }}>
            <div
              style={{
                flex: 1,
                border: `1px solid ${DarkColors.border}`,
                borderRadius: BorderRadius.md,
                padding: '13px 15px',
                color: DarkColors.text,
                fontSize: 15,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <MapPin size={16} color={DarkColors.accent} />
              HSR Layout · Rooftop
            </div>
            <div
              style={{
                border: `1px solid ${DarkColors.border}`,
                borderRadius: BorderRadius.md,
                padding: '13px 18px',
                color: DarkColors.text,
                fontSize: 15,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Users size={16} color={DarkColors.accent} />
              6 spots
            </div>
          </div>

          <div
            style={{
              backgroundColor: DarkColors.primary,
              color: '#000000',
              borderRadius: BorderRadius.md,
              padding: '16px 20px',
              textAlign: 'center',
              fontSize: 14.5,
              fontWeight: 900,
              letterSpacing: 1,
              opacity: frame >= 136 ? 1 : 0.35,
            }}
          >
            PUBLISH EVENT
          </div>

          <CursorLayer waypoints={formWaypoints} clickFrames={[168]} dark origin="top-left" />
        </div>
      ) : (
        <div
          style={{
            width: 640,
            backgroundColor: LightColors.background,
            border: `1.5px solid ${LightColors.border}`,
            borderRadius: 22,
            padding: '24px 28px 28px',
            boxShadow: Shadows.cardElevated,
            fontFamily: 'Roboto, sans-serif',
            opacity: interpolate(dashPop, [0, 1], [0.2, 1]),
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: BorderRadius.md,
                backgroundColor: LightColors.primary,
                color: '#FFFFFF',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              YOUR EVENT
            </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: LightColors.text }}>
              GUESTS &nbsp;{joinedCount} / 6 {joinedCount === 6 ? '· FULL' : ''}
            </span>
          </div>

          <div
            style={{
              fontSize: 23,
              fontWeight: 900,
              color: LightColors.text,
              paddingBottom: 14,
              marginBottom: 16,
              borderBottom: `1px solid ${LightColors.borderSubtle}`,
            }}
          >
            ROOFTOP CHAI &amp; BOARD GAMES
          </div>

          <div
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: 1.2,
              color: LightColors.accent,
              marginBottom: 12,
            }}
          >
            PENDING REQUESTS ({Math.max(0, 6 - joinedCount)})
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {requests.map((req) => (
              <div
                key={req.persona.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  borderRadius: BorderRadius.lg,
                  border: `1px solid ${LightColors.borderSubtle}`,
                  backgroundColor: LightColors.surface,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <UserAvatar persona={req.persona} size={40} />
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: LightColors.text }}>
                      {req.persona.name}
                    </div>
                    <div style={{ fontSize: 12, color: LightColors.accent }}>{req.meta}</div>
                  </div>
                </div>

                {req.ok ? (
                  <div
                    style={{
                      padding: '8px 16px',
                      borderRadius: BorderRadius.md,
                      backgroundColor: LightColors.pillBg,
                      color: LightColors.text,
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    Accepted ✓
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <div
                      style={{
                        padding: '8px 16px',
                        borderRadius: BorderRadius.md,
                        backgroundColor: LightColors.primary,
                        color: '#FFFFFF',
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      Accept
                    </div>
                    <div
                      style={{
                        padding: '8px 14px',
                        borderRadius: BorderRadius.md,
                        border: `1px solid ${LightColors.borderSubtle}`,
                        color: LightColors.accent,
                        fontSize: 13,
                        fontWeight: 500,
                      }}
                    >
                      Decline
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <CursorLayer waypoints={dashWaypoints} clickFrames={[218, 244, 270]} origin="top-left" />
        </div>
      )}
    </CameraRig>
  );
};
