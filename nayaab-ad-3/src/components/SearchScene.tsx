import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Search, Briefcase, Users } from 'lucide-react';
import { CameraRig, CameraKeyframe } from '../engine/CameraRig';
import { CursorLayer, CursorWaypoint } from '../engine/CursorLayer';
import { BlinkingCaret, useTypedText } from '../engine/Typewriter';
import { LightColors, BorderRadius, Shadows } from '../theme/nayaabTokens';

export const SearchScene: React.FC = () => {
  const frame = useCurrentFrame(); // 0..365
  const { fps } = useVideoConfig();

  const tMove = useTypedText('just moved to bangalore', 112, 162, 'type');
  const tNet = useTypedText('networking events bangalore', 214, 252, 'type');
  const tDateIn = useTypedText('dating apps', 274, 292, 'type');
  const tDateOut = useTypedText('dating apps', 304, 322, 'backspace');
  const tNayaab = useTypedText('nayaab.app', 336, 358, 'type');

  let activeQuery = '';
  let isTyping = false;
  if (frame >= 112 && frame < 210) {
    activeQuery = tMove;
    isTyping = frame < 162;
  } else if (frame >= 214 && frame < 270) {
    activeQuery = tNet;
    isTyping = frame < 252;
  } else if (frame >= 274 && frame < 304) {
    activeQuery = tDateIn;
    isTyping = frame < 292;
  } else if (frame >= 304 && frame < 332) {
    activeQuery = tDateOut;
    isTyping = frame < 322;
  } else if (frame >= 332) {
    activeQuery = tNayaab;
    isTyping = frame >= 336 && frame < 358;
  }

  const showAutocomplete = frame >= 130 && frame < 180;
  const showFriendSerp = frame >= 180 && frame < 210;
  const showNetSerp = frame >= 252 && frame < 272;

  const boxWidth = 860;
  const baseScale = 1.24;

  const keyframes: CameraKeyframe[] = [
    { frame: 0, scale: 2.55, x: 15, y: 0 },
    { frame: 82, scale: 2.55, x: 15, y: 0 },
    { frame: 108, scale: baseScale, x: 0, y: 0 },
    { frame: 175, scale: baseScale, x: 0, y: 0 },
    { frame: 192, scale: 1.42, x: 0, y: -3 },
    { frame: 210, scale: baseScale, x: 0, y: 0 },
    { frame: 254, scale: 1.38, x: 0, y: -2 },
    { frame: 272, scale: baseScale, x: 0, y: 0 },
    { frame: 300, scale: 1.56, x: 8, y: 1 },
    { frame: 332, scale: baseScale, x: 0, y: 0 },
    { frame: 364, scale: 1.45, x: 0, y: 0 },
  ];

  // Top-left coordinates inside the 860px search container (input centerY=76, GO=(807,76), row1=(310,150))
  const waypoints: CursorWaypoint[] = [
    { frame: 0, x: 500, y: 120, opacity: 0 },
    { frame: 150, x: 480, y: 110, opacity: 0 },
    { frame: 156, x: 460, y: 120, opacity: 1 },
    { frame: 174, x: 310, y: 150, opacity: 1 }, // Hover autocomplete row 1
    { frame: 184, x: 310, y: 150, opacity: 1 },
    { frame: 194, x: 310, y: 150, opacity: 0 }, // Hide cleanly while reading SERP
    { frame: 344, x: 740, y: 120, opacity: 0 },
    { frame: 348, x: 760, y: 100, opacity: 1 },
    { frame: 360, x: 807, y: 76, opacity: 1 },  // Land dead-center on GO button
    { frame: 365, x: 807, y: 76, opacity: 1 },
  ];

  const dropProgress = spring({
    frame: Math.max(0, frame - 130),
    fps,
    config: { damping: 18, stiffness: 180 },
  });

  const serpOpacity = showFriendSerp
    ? interpolate(frame, [180, 188], [0, 1], { extrapolateRight: 'clamp' })
    : showNetSerp
      ? interpolate(frame, [252, 258], [0, 1], { extrapolateRight: 'clamp' })
      : 0;

  const moveY = showFriendSerp || showNetSerp ? -125 : 0;

  return (
    <CameraRig keyframes={keyframes} backgroundColor={LightColors.background}>
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Roboto, sans-serif',
        }}
      >
        <div
          style={{
            width: boxWidth,
            transform: `translateY(${moveY}px)`,
            position: 'relative',
          }}
        >
          <div
            style={{
              textAlign: 'center',
              marginBottom: 22,
              fontSize: 15,
              letterSpacing: 3.2,
              textTransform: 'uppercase',
              color: LightColors.accent,
              fontWeight: 500,
              opacity: frame < 95 ? 0 : 1,
            }}
          >
            Search
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: LightColors.inputBackground,
              border: `1.5px solid ${LightColors.border}`,
              borderRadius: BorderRadius.lg,
              padding: '18px 22px',
              boxShadow: Shadows.card,
              minHeight: 74,
              gap: 14,
            }}
          >
            <Search size={24} color={LightColors.accent} />
            <div
              style={{
                flex: 1,
                fontSize: 30,
                fontWeight: 400,
                color: LightColors.text,
                letterSpacing: -0.2,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
            >
              {activeQuery}
              <BlinkingCaret
                color={LightColors.primary}
                height={32}
                alwaysOnWhileTyping={isTyping}
              />
            </div>
            <div
              style={{
                backgroundColor: LightColors.primary,
                color: '#FFFFFF',
                borderRadius: BorderRadius.sm,
                padding: '10px 20px',
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 0.8,
                opacity: activeQuery.length > 0 ? 1 : 0.15,
              }}
            >
              GO
            </div>
          </div>

          {showAutocomplete && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                marginTop: 8,
                backgroundColor: LightColors.background,
                border: `1px solid ${LightColors.borderSubtle}`,
                borderRadius: BorderRadius.lg,
                boxShadow: Shadows.cardElevated,
                overflow: 'hidden',
                opacity: dropProgress,
                transform: `translateY(${(1 - dropProgress) * -8}px)`,
              }}
            >
              {[
                { q: 'just moved to bangalore', bold: ' how to make friends', highlight: true },
                { q: 'just moved to bangalore', bold: ' pg in hsr layout', highlight: false },
                { q: 'just moved to bangalore', bold: ' weekend plans', highlight: false },
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '17px 22px',
                    fontSize: 22,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    backgroundColor:
                      item.highlight && frame >= 168 ? LightColors.surfaceMuted : 'transparent',
                    borderBottom:
                      idx < 2 ? `1px solid ${LightColors.borderSubtle}` : 'none',
                  }}
                >
                  <Search size={18} color={LightColors.accent} />
                  <span>
                    <span style={{ color: LightColors.accent }}>{item.q}</span>
                    <strong style={{ color: LightColors.text, fontWeight: 700 }}>
                      {item.bold}
                    </strong>
                  </span>
                </div>
              ))}
            </div>
          )}

          {showFriendSerp && (
            <div style={{ marginTop: 24, opacity: serpOpacity }}>
              <div
                style={{
                  padding: '22px 26px',
                  border: `1px solid ${LightColors.borderSubtle}`,
                  borderRadius: BorderRadius.lg,
                  backgroundColor: LightColors.surface,
                }}
              >
                <div style={{ fontSize: 13.5, color: LightColors.accent, marginBottom: 5 }}>
                  forum · 2 years ago
                </div>
                <div style={{ fontSize: 23, fontWeight: 700, color: LightColors.text }}>
                  Why is making adult friends in Bengaluru so hard?
                </div>
                <div style={{ fontSize: 16.5, color: LightColors.accent, marginTop: 6 }}>
                  243 replies · “Everyone already has their college gang...”
                </div>
              </div>
            </div>
          )}

          {showNetSerp && (
            <div style={{ marginTop: 24, opacity: serpOpacity }}>
              <div
                style={{
                  padding: '22px 26px',
                  border: `1px solid ${LightColors.borderSubtle}`,
                  borderRadius: BorderRadius.lg,
                  backgroundColor: LightColors.surface,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontSize: 13.5, color: LightColors.accent, marginBottom: 5 }}>
                    <Briefcase size={13} style={{ display: 'inline', marginRight: 6 }} />
                    Koramangala · Entry ₹999
                  </div>
                  <div style={{ fontSize: 23, fontWeight: 700, color: LightColors.text }}>
                    B2B SaaS Founders &amp; Pitch Mixer
                  </div>
                  <div style={{ fontSize: 16.5, color: LightColors.accent, marginTop: 5 }}>
                    Bring 50 business cards · Name badges mandatory
                  </div>
                </div>
                <Users size={26} color={LightColors.accent} />
              </div>
            </div>
          )}

          {/* Cursor anchored inside the 860px container so it scales/pans with CameraRig */}
          <CursorLayer waypoints={waypoints} clickFrames={[178, 364]} origin="top-left" />
        </div>
      </div>
    </CameraRig>
  );
};
