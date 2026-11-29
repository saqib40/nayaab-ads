import React from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Home,
  Link2,
  MapPin,
  MessageCircle,
  Plus,
  Search,
  Share2,
  SlidersHorizontal,
  User,
} from 'lucide-react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { PERSONAS } from '../data/personas';
import { CameraRig } from '../engine/CameraRig';
import { TouchPointer, TouchWaypoint } from '../engine/TouchPointer';
import { BorderRadius, LightColors, Shadows } from '../theme/nayaabTokens';
import { G, OctoberEmptyPhoneView } from './MobilePhoneCalendar';
import { PHONE_H, PHONE_W, PhoneFrame } from './PhoneFrame';
import { UserAvatar } from './UserAvatar';

/** Pure stateless Nayaab Feed view (390x796 app viewport inside PhoneFrame) */
const NayaabFeedContent: React.FC<{ cardSelected?: boolean }> = ({ cardSelected = false }) => (
  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF' }}>
    <div style={{ flex: 1, padding: '8px 16px 0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <span
          style={{
            fontFamily: '"Dancing Script", cursive',
            fontSize: 38,
            fontWeight: 700,
            color: LightColors.primary,
            letterSpacing: -1,
          }}
        >
          Nayaab
        </span>
        <SlidersHorizontal size={22} color={LightColors.text} />
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          border: `1px solid ${LightColors.border}`,
          borderRadius: BorderRadius.md,
          padding: '9px 12px',
          marginBottom: 16,
          fontSize: 13.5,
        }}
      >
        <Search size={15} color={LightColors.accent} />
        <span>Koramangala, Bengaluru</span>
      </div>

      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>Nearby Upcoming</div>

      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: BorderRadius.lg,
          border: `1px solid ${cardSelected ? LightColors.primary : LightColors.borderSubtle}`,
          boxShadow: Shadows.card,
          overflow: 'hidden',
        }}
      >
        <div style={{ width: '100%', aspectRatio: '16 / 9', overflow: 'hidden' }}>
          <Img
            src={staticFile('images/cafe2_desktop.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%' }}
          />
        </div>
        <div style={{ padding: '12px 14px 14px' }}>
          <div
            style={{
              display: 'inline-block',
              padding: '2px 8px',
              borderRadius: BorderRadius.lg,
              backgroundColor: LightColors.pillBg,
              fontSize: 9.5,
              fontWeight: 700,
              letterSpacing: 1,
              marginBottom: 6,
            }}
          >
            OPEN
          </div>
          <div style={{ fontSize: 18, fontWeight: 900, marginBottom: 6 }}>Saturday Filter Coffee</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: LightColors.accent, fontSize: 11.5, marginBottom: 3 }}>
            <Calendar size={12} /> Sat, 11:00 AM
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: LightColors.accent, fontSize: 11.5, marginBottom: 10 }}>
            <MapPin size={12} /> Koramangala · 1.4 km away
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
                {[PERSONAS.ananya, PERSONAS.arjun, PERSONAS.sneha].map((p, i) => (
                  <UserAvatar key={p.id} persona={p} size={24} style={{ marginLeft: i > 0 ? -7 : 0 }} />
                ))}
              </div>
              <div style={{ fontSize: 11, fontWeight: 500, color: LightColors.accent }}>3 of 6 joined</div>
            </div>
            <div
              style={{
                backgroundColor: LightColors.primary,
                color: '#FFFFFF',
                borderRadius: BorderRadius.md,
                padding: '8px 18px',
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: 0.9,
              }}
            >
              VIEW
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      style={{
        height: 68,
        borderTop: `1px solid ${LightColors.border}`,
        backgroundColor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingBottom: 12,
      }}
    >
      {[
        { icon: Home, label: 'Home', active: true },
        { icon: Calendar, label: 'Events' },
        { icon: Plus, label: 'Create', fab: true },
        { icon: MessageCircle, label: 'Chats' },
        { icon: User, label: 'Profile' },
      ].map((item, idx) => {
        const Icon = item.icon;
        return (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            {item.fab ? (
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: '#000000',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: -10,
                }}
              >
                <Icon size={20} />
              </div>
            ) : (
              <Icon size={18} color={item.active ? '#000000' : LightColors.accent} />
            )}
            <span style={{ fontSize: 9.5, fontWeight: item.active ? 700 : 500, color: '#000000' }}>
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  </div>
);

/** Pure stateless Event Detail view (390x796 app viewport inside PhoneFrame) */
const NayaabDetailContent: React.FC<{ requested: boolean }> = ({ requested }) => (
  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#FFFFFF' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 18px' }}>
      <ArrowLeft size={20} color={LightColors.text} />
      <Share2 size={18} color={LightColors.text} />
    </div>

    <div style={{ flex: 1, padding: '4px 18px 0' }}>
      <div
        style={{
          display: 'inline-block',
          padding: '3px 9px',
          borderRadius: BorderRadius.md,
          backgroundColor: LightColors.pillBg,
          fontSize: 9.5,
          fontWeight: 700,
          letterSpacing: 1,
          marginBottom: 8,
        }}
      >
        OPEN · KORAMANGALA
      </div>

      <div style={{ fontSize: 24, fontWeight: 900, letterSpacing: -0.3, lineHeight: 1.12, marginBottom: 10 }}>
        SATURDAY FILTER COFFEE
      </div>

      <div style={{ fontSize: 13, color: LightColors.accent, lineHeight: 1.45, marginBottom: 16 }}>
        Slow Saturday morning coffee, zero networking pitch, good people in Koramangala.
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          paddingBottom: 14,
          marginBottom: 14,
          borderBottom: `1px solid ${LightColors.borderSubtle}`,
          fontSize: 12.5,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: LightColors.accent }}>Date &amp; Time</span>
          <span style={{ fontWeight: 700 }}>Sat · 11:00 AM</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: LightColors.accent }}>Address</span>
          <span style={{ fontWeight: 700 }}>Hidden until host approves</span>
        </div>
      </div>

      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.1, color: LightColors.accent, marginBottom: 8 }}>
        HOST · VIBE CHECK
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 14px',
          borderRadius: BorderRadius.lg,
          border: `1px solid ${LightColors.borderSubtle}`,
          backgroundColor: LightColors.surface,
          marginBottom: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <UserAvatar persona={PERSONAS.ananya} size={44} />
          <div>
            <div style={{ fontSize: 14.5, fontWeight: 900 }}>{PERSONAS.ananya.name}</div>
            <div style={{ fontSize: 11.5, color: LightColors.accent }}>{PERSONAS.ananya.handle}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4, fontSize: 10.5, fontWeight: 500 }}>
              <Link2 size={11} />
              <span>Instagram · Spotify · 14 Vouches</span>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 17, fontWeight: 900 }}>14</div>
          <div style={{ fontSize: 9.5, color: LightColors.accent }}>Vouches</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11.5, color: LightColors.accent }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Calendar size={12} /> 3 / 6 guests · 3 spots left
        </span>
        <span style={{ fontWeight: 500, color: LightColors.text }}>Koramangala</span>
      </div>
    </div>

    <div
      style={{
        padding: '12px 18px 34px',
        borderTop: `1px solid ${LightColors.borderSubtle}`,
        backgroundColor: '#FFFFFF',
      }}
    >
      <div
        style={{
          backgroundColor: requested ? LightColors.surfaceMuted : LightColors.primary,
          color: requested ? LightColors.text : '#FFFFFF',
          border: `1.5px solid ${LightColors.primary}`,
          borderRadius: BorderRadius.md,
          padding: '14px 16px',
          textAlign: 'center',
          fontSize: 13.5,
          fontWeight: 900,
          letterSpacing: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        {requested && <CheckCircle2 size={16} />}
        {requested ? 'REQUEST PENDING...' : 'REQUEST TO JOIN'}
      </div>
    </div>
  </div>
);

/** Shared dual-phone iOS horizontal carousel slide (zero blank grey frames!) */
const DualPhoneSwipe: React.FC<{
  t: number;
  leftApp: React.ReactNode;
  rightApp: React.ReactNode;
}> = ({ t, leftApp, rightApp }) => {
  const stepX = 448;
  return (
    <CameraRig keyframes={[{ frame: 0, scale: 1.12, x: 0, y: 0 }]} backgroundColor={G.studioBg}>
      <div style={{ position: 'relative', width: PHONE_W + 20, height: PHONE_H + 20 }}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            transform: `translateX(${-t * stepX}px) scale(${1 - t * 0.06})`,
            transformOrigin: 'center center',
          }}
        >
          <PhoneFrame>{leftApp}</PhoneFrame>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            transform: `translateX(${(1 - t) * stepX}px) scale(${0.94 + t * 0.06})`,
            transformOrigin: 'center center',
          }}
        >
          <PhoneFrame>{rightApp}</PhoneFrame>
        </div>
      </div>
    </CameraRig>
  );
};

/**
 * Unified App-Switcher + Nayaab Stage (`Sequence from={434} durationInFrames={178}` -> global 434..612):
 * - 0..20 (global 434..454): Simultaneous iOS App Switcher swipe (October Calendar <-> Nayaab Feed)
 * - 20..64 (global 454..498): Feed macro zoom -> tap VIEW at lf=62 (global 496)
 * - 64..76 (global 498..510): Native iOS stack push (Feed slides left & dims as Detail slides over top)
 * - 76..158 (global 510..592): Detail + Vibe Check -> tap REQUEST TO JOIN at lf=122 (global 556) -> pull back to 1.12
 * - 158..178 (global 592..612): Simultaneous iOS App Switcher swipe (Nayaab Detail <-> October Calendar)
 */
export const MobileAppDeckStage: React.FC = () => {
  const frame = useCurrentFrame(); // 0..178 (global 434..612)

  // Overlapping entry swipe: October Calendar -> Nayaab Feed
  if (frame < 20) {
    const t = interpolate(frame, [0, 20], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    return (
      <DualPhoneSwipe
        t={t}
        leftApp={<OctoberEmptyPhoneView />}
        rightApp={<NayaabFeedContent />}
      />
    );
  }

  // Overlapping return swipe: Nayaab Event Detail -> October Calendar
  if (frame >= 158) {
    const t = interpolate(frame, [158, 178], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    return (
      <DualPhoneSwipe
        t={t}
        leftApp={<NayaabDetailContent requested />}
        rightApp={<OctoberEmptyPhoneView />}
      />
    );
  }

  // Inside Nayaab (local 20..158 -> global 454..592)
  const navPushT = interpolate(frame, [64, 76], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const requested = frame >= 122; // global 556

  const waypoints: TouchWaypoint[] = [
    { frame: 20, x: 250, y: 470, opacity: 0 },
    { frame: 30, x: 280, y: 505, opacity: 1 },
    { frame: 60, x: 316, y: 540, opacity: 1 },  // Tap VIEW at lf=62 (global 496)
    { frame: 90, x: 165, y: 500, opacity: 1 },  // Inspect Ananya Vibe Check
    { frame: 118, x: 195, y: 774, opacity: 1 }, // Tap REQUEST TO JOIN at lf=122 (global 556)
    { frame: 144, x: 195, y: 774, opacity: 1 },
    { frame: 158, x: 195, y: 820, opacity: 0 },
  ];

  return (
    <CameraRig
      keyframes={[
        { frame: 20, scale: 1.12, x: 0, y: 0 },
        { frame: 44, scale: 1.50, x: 0, y: 5 },
        { frame: 64, scale: 1.52, x: 0, y: 4 },
        { frame: 118, scale: 1.54, x: 0, y: -9 },
        { frame: 144, scale: 1.54, x: 0, y: -9 },
        { frame: 158, scale: 1.12, x: 0, y: 0 },
      ]}
      backgroundColor={G.studioBg}
    >
      <PhoneFrame
        pointer={
          <TouchPointer
            waypoints={waypoints}
            tapFrames={[62, 122]}
            origin="top-left"
          />
        }
      >
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex' }}>
          {/* Feed underneath during iOS stack push */}
          {navPushT < 1 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                transform: `translateX(${-navPushT * 115}px)`,
                opacity: 1 - navPushT * 0.25,
              }}
            >
              <NayaabFeedContent cardSelected={frame >= 54} />
            </div>
          )}

          {/* Event Detail sliding in cleanly from right */}
          {navPushT > 0 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                transform: `translateX(${(1 - navPushT) * 390}px)`,
                boxShadow: navPushT < 1 ? '-12px 0 28px rgba(0,0,0,0.16)' : undefined,
              }}
            >
              <NayaabDetailContent requested={requested} />
            </div>
          )}
        </div>
      </PhoneFrame>
    </CameraRig>
  );
};
