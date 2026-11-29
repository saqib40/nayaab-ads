import React from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { useCurrentFrame } from 'remotion';
import { PERSONAS } from '../data/personas';
import { CameraRig } from '../engine/CameraRig';
import { CursorLayer, CursorWaypoint } from '../engine/CursorLayer';
import { BorderRadius, LightColors, Shadows } from '../theme/nayaabTokens';
import { UserAvatar } from './UserAvatar';

/**
 * Scene 7a (local 0..90 -> global 720..810):
 * Faithful vouch.tsx with consistent Ananya/Arjun/Sneha avatars and dead-center button clicks
 */
export const VouchModal: React.FC = () => {
  const frame = useCurrentFrame(); // 0..90

  const vouchedAnanya = true;
  const vouchedArjun = frame >= 36;
  const vouchedSneha = frame >= 62;

  const people = [
    { persona: PERSONAS.ananya, vouched: vouchedAnanya },
    { persona: PERSONAS.arjun, vouched: vouchedArjun },
    { persona: PERSONAS.sneha, vouched: vouchedSneha },
  ];

  // Top-left inside 600px card:
  // Button centerX = 508px; Arjun row centerY = 408px; Sneha row centerY = 490px
  const waypoints: CursorWaypoint[] = [
    { frame: 0, x: 420, y: 300, opacity: 0 },
    { frame: 10, x: 455, y: 325, opacity: 1 },
    { frame: 32, x: 506, y: 374, opacity: 1 }, // Dead-center on Arjun VOUCH button
    { frame: 44, x: 506, y: 374, opacity: 1 },
    { frame: 58, x: 506, y: 454, opacity: 1 }, // Dead-center on Sneha VOUCH button
    { frame: 90, x: 506, y: 454, opacity: 1 },
  ];

  return (
    <CameraRig
      keyframes={[
        { frame: 0, scale: 1.22, x: 0, y: 0 },
        { frame: 90, scale: 1.38, x: 0, y: -4 },
      ]}
      backgroundColor={LightColors.background}
    >
      <div
        style={{
          width: 600,
          backgroundColor: LightColors.background,
          border: `1.5px solid ${LightColors.border}`,
          borderRadius: 22,
          padding: '24px 28px 28px',
          boxShadow: Shadows.cardElevated,
          fontFamily: 'Roboto, sans-serif',
          position: 'relative',
        }}
      >
        <div style={{ marginBottom: 12 }}>
          <ArrowLeft size={22} color={LightColors.text} />
        </div>

        <div
          style={{
            fontSize: 40,
            fontWeight: 900,
            color: LightColors.text,
            lineHeight: 1.05,
            marginBottom: 8,
          }}
        >
          VOUCH
        </div>
        <div style={{ fontSize: 14.5, color: LightColors.accent, marginBottom: 18 }}>
          Vouch for people you actually met. This cannot be undone.
        </div>

        <div
          style={{
            display: 'inline-block',
            backgroundColor: LightColors.primary,
            color: '#FFFFFF',
            borderRadius: BorderRadius.md,
            padding: '4px 10px',
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: 1,
            marginBottom: 8,
          }}
        >
          COMPLETED
        </div>
        <div style={{ fontSize: 18, fontWeight: 700, color: LightColors.text }}>
          Friday Board Game Night
        </div>
        <div style={{ fontSize: 13, color: LightColors.accent, marginBottom: 18 }}>
          3 attendees
        </div>

        <div
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: 1.1,
            textTransform: 'uppercase',
            color: LightColors.accent,
            marginBottom: 10,
          }}
        >
          Attendees
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {people.map(({ persona, vouched }) => (
            <div
              key={persona.id}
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
                <UserAvatar persona={persona} size={44} />
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: LightColors.text }}>
                    {persona.name}
                  </div>
                  <div style={{ fontSize: 12.5, color: LightColors.accent }}>
                    {persona.handle}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  minWidth: 106,
                  padding: '8px 16px',
                  borderRadius: BorderRadius.md,
                  border: `1.5px solid ${LightColors.primary}`,
                  backgroundColor: vouched ? LightColors.primary : LightColors.background,
                  color: vouched ? '#FFFFFF' : LightColors.text,
                  fontSize: 12.5,
                  fontWeight: 700,
                  letterSpacing: 0.8,
                }}
              >
                {vouched && <Check size={14} />}
                {vouched ? 'VOUCHED' : 'VOUCH'}
              </div>
            </div>
          ))}
        </div>

        <CursorLayer waypoints={waypoints} clickFrames={[36, 62]} origin="top-left" />
      </div>
    </CameraRig>
  );
};
