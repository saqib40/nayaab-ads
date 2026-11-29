import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Calendar, MapPin, Search, SlidersHorizontal } from 'lucide-react';
import { PERSONAS, Persona } from '../data/personas';
import { CameraRig, CameraKeyframe } from '../engine/CameraRig';
import { CursorLayer, CursorWaypoint } from '../engine/CursorLayer';
import { BorderRadius, LightColors, Shadows } from '../theme/nayaabTokens';
import { UserAvatar } from './UserAvatar';

interface EventCardProps {
  title: string;
  status: 'OPEN' | 'HAPPENING' | 'CLOSED';
  time: string;
  location: string;
  distance: string;
  description: string;
  imagePath: string;
  imagePos?: string;
  joinedCount: number;
  totalCapacity: number;
  guests: Persona[];
  highlighted?: boolean;
}

export const EventCardReplica: React.FC<EventCardProps> = ({
  title,
  status,
  time,
  location,
  distance,
  description,
  imagePath,
  imagePos = 'center 25%',
  joinedCount,
  totalCapacity,
  guests,
  highlighted = false,
}) => {
  return (
    <div
      style={{
        backgroundColor: LightColors.background,
        borderRadius: BorderRadius.lg,
        border: `1px solid ${highlighted ? LightColors.primary : LightColors.borderSubtle}`,
        boxShadow: highlighted ? Shadows.cardElevated : Shadows.card,
        overflow: 'hidden',
        fontFamily: 'Roboto, sans-serif',
        width: '100%',
      }}
    >
      <div style={{ width: '100%', aspectRatio: '16 / 9', overflow: 'hidden', position: 'relative' }}>
        <Img
          src={staticFile(imagePath)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: imagePos,
          }}
        />
      </div>

      <div style={{ padding: '20px 24px 22px' }}>
        <div
          style={{
            display: 'inline-block',
            padding: '4px 10px',
            borderRadius: BorderRadius.lg,
            backgroundColor: LightColors.pillBg,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.1,
            textTransform: 'uppercase',
            color: LightColors.text,
            marginBottom: 10,
          }}
        >
          {status}
        </div>

        <div
          style={{
            fontSize: 23,
            fontWeight: 900,
            color: LightColors.text,
            lineHeight: 1.2,
            marginBottom: 10,
          }}
        >
          {title}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: LightColors.accent, fontSize: 13.5 }}>
            <Calendar size={14} color={LightColors.accent} />
            <span>{time}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: LightColors.accent, fontSize: 13.5 }}>
            <MapPin size={14} color={LightColors.accent} />
            <span>
              {location} · {distance}
            </span>
          </div>
        </div>

        <div
          style={{
            fontSize: 15,
            color: LightColors.accent,
            lineHeight: 1.45,
            marginBottom: 18,
          }}
        >
          {description}
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 6 }}>
              {guests.map((g, idx) => (
                <UserAvatar
                  key={g.id}
                  persona={g}
                  size={30}
                  style={{
                    marginLeft: idx > 0 ? -9 : 0,
                    zIndex: guests.length - idx,
                  }}
                />
              ))}
            </div>
            <div style={{ fontSize: 13, fontWeight: 500, color: LightColors.accent }}>
              {joinedCount} of {totalCapacity} joined
            </div>
          </div>

          <div
            style={{
              backgroundColor: LightColors.primary,
              color: '#FFFFFF',
              borderRadius: BorderRadius.md,
              padding: '11px 24px',
              fontSize: 13.5,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            VIEW
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Scene 4b (local 0..85 -> global 365..450): Faithful FeedScreen replica
 */
export const NayaabFeedDiscovery: React.FC = () => {
  const frame = useCurrentFrame(); // 0..85
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 150 } });

  const keyframes: CameraKeyframe[] = [
    { frame: 0, scale: 1.06, x: 0, y: 0 },
    { frame: 35, scale: 1.18, x: 0, y: -3 },
    { frame: 75, scale: 1.48, x: 0, y: -15 },
  ];

  // Top-left coordinates inside the 560px Feed card -> VIEW button center is (474, 678)
  const waypoints: CursorWaypoint[] = [
    { frame: 0, x: 340, y: 260, opacity: 0 },
    { frame: 14, x: 360, y: 310, opacity: 1 },
    { frame: 46, x: 430, y: 540, opacity: 1 },
    { frame: 68, x: 474, y: 678, opacity: 1 },
    { frame: 85, x: 474, y: 678, opacity: 1 },
  ];

  return (
    <CameraRig keyframes={keyframes} backgroundColor={LightColors.background}>
      <div
        style={{
          width: 560,
          backgroundColor: LightColors.background,
          border: `1.5px solid ${LightColors.border}`,
          borderRadius: 24,
          padding: '22px 24px 26px',
          boxShadow: Shadows.cardElevated,
          opacity: interpolate(enter, [0, 1], [0.2, 1]),
          transform: `translateY(${(1 - enter) * 20}px)`,
          fontFamily: 'Roboto, sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: '"Dancing Script", cursive',
              fontSize: 44,
              fontWeight: 700,
              color: LightColors.primary,
              letterSpacing: -1,
              lineHeight: 1.1,
            }}
          >
            Nayaab
          </span>
          <SlidersHorizontal size={26} color={LightColors.text} />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            border: `1px solid ${LightColors.border}`,
            borderRadius: BorderRadius.md,
            padding: '11px 14px',
            marginBottom: 20,
            fontSize: 15,
            color: LightColors.text,
          }}
        >
          <Search size={17} color={LightColors.accent} />
          <span>HSR Layout, Bengaluru</span>
        </div>

        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: LightColors.text,
            marginBottom: 14,
          }}
        >
          Nearby Upcoming
        </div>

        <EventCardReplica
          title="Friday Board Game Night"
          status="OPEN"
          time="Fri, 7:30 PM"
          location="HSR Layout"
          distance="1.2 km away"
          description="No awkward intros. Bring your favorite game or just pull up a chair for chai & Catan."
          imagePath="images/cafe2_desktop.jpg"
          imagePos="center 20%"
          joinedCount={4}
          totalCapacity={6}
          guests={[PERSONAS.ananya, PERSONAS.arjun, PERSONAS.sneha, PERSONAS.rohan]}
          highlighted={frame >= 62}
        />

        <CursorLayer waypoints={waypoints} clickFrames={[73]} origin="top-left" />
      </div>
    </CameraRig>
  );
};

/**
 * Scene 7b (local 0..90 -> global 810..900): Weekend Habit Montage
 */
export const NayaabHabitMontage: React.FC = () => {
  const frame = useCurrentFrame(); // 0..90
  const showSecond = frame >= 45;

  return (
    <CameraRig
      keyframes={[
        { frame: 0, scale: 1.24, x: 0, y: 0 },
        { frame: 44, scale: 1.34, x: 0, y: -2 },
        { frame: 45, scale: 1.26, x: 0, y: 0 },
        { frame: 90, scale: 1.36, x: 0, y: -2 },
      ]}
      backgroundColor={LightColors.background}
    >
      <div style={{ width: 580, fontFamily: 'Roboto, sans-serif' }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 1.4,
            textTransform: 'uppercase',
            color: LightColors.accent,
            marginBottom: 12,
            textAlign: 'center',
          }}
        >
          {showSecond ? 'Happening Now · HSR Layout' : 'Next Weekend · Koramangala'}
        </div>
        {!showSecond ? (
          <EventCardReplica
            title="Midnight Chai & Street Walk"
            status="OPEN"
            time="Sat, 9:30 PM"
            location="Koramangala"
            distance="2.4 km away"
            description="Late-night walk, bun maska, and zero small talk."
            imagePath="images/grid1.jpeg"
            imagePos="center 28%"
            joinedCount={5}
            totalCapacity={6}
            guests={[PERSONAS.arjun, PERSONAS.sneha, PERSONAS.ananya, PERSONAS.rohan]}
            highlighted
          />
        ) : (
          <EventCardReplica
            title="Sunday Turf Football & Breakfast"
            status="HAPPENING"
            time="Sun, 7:00 AM"
            location="HSR Layout"
            distance="1.8 km away"
            description="7v7 friendly match followed by filter kaapi & dosas."
            imagePath="images/grid0_optimized.jpg"
            imagePos="center 28%"
            joinedCount={14}
            totalCapacity={16}
            guests={[PERSONAS.sneha, PERSONAS.ananya, PERSONAS.arjun, PERSONAS.rohan]}
            highlighted
          />
        )}
      </div>
    </CameraRig>
  );
};
