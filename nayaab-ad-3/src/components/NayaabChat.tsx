import React from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraRig, CameraKeyframe } from '../engine/CameraRig';
import { CursorLayer, CursorWaypoint } from '../engine/CursorLayer';
import { BlinkingCaret, useTypedText } from '../engine/Typewriter';
import { BorderRadius, LightColors, Shadows } from '../theme/nayaabTokens';

interface ChatBubble {
  sender: string;
  text: string;
  isMe?: boolean;
  appearFrame: number;
}

const Bubble: React.FC<{ msg: ChatBubble; frame: number; fps: number }> = ({
  msg,
  frame,
  fps,
}) => {
  if (frame < msg.appearFrame) return null;
  const pop = spring({
    frame: frame - msg.appearFrame,
    fps,
    config: { damping: 16, stiffness: 220 },
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: msg.isMe ? 'flex-end' : 'flex-start',
        transform: `translateY(${(1 - pop) * 14}px) scale(${0.95 + pop * 0.05})`,
        opacity: interpolate(pop, [0, 1], [0.2, 1]),
      }}
    >
      {!msg.isMe && (
        <span style={{ fontSize: 12, fontWeight: 700, color: LightColors.accent, marginBottom: 4, marginLeft: 4 }}>
          {msg.sender}
        </span>
      )}
      <div
        style={{
          maxWidth: '82%',
          padding: '12px 16px',
          borderRadius: 14,
          backgroundColor: msg.isMe ? LightColors.primary : LightColors.surfaceMuted,
          color: msg.isMe ? '#FFFFFF' : LightColors.text,
          fontSize: 17,
          fontWeight: 500,
          lineHeight: 1.35,
          border: msg.isMe ? 'none' : `1px solid ${LightColors.borderSubtle}`,
        }}
      >
        {msg.text}
      </div>
    </div>
  );
};

export const ComicChatScene: React.FC = () => {
  const frame = useCurrentFrame(); // 0..120
  const { fps } = useVideoConfig();

  const messages: ChatBubble[] = [
    {
      sender: 'Arjun',
      text: 'Wait which Third Wave in HSR? There are literally 3 on 27th Main 😭',
      appearFrame: 12,
    },
    {
      sender: 'Sneha',
      text: 'The one near BDA complex lol',
      appearFrame: 50,
    },
    {
      sender: 'Ananya',
      text: 'Bringing UNO. No mercy.',
      appearFrame: 84,
    },
  ];

  const keyframes: CameraKeyframe[] = [
    { frame: 0, scale: 1.24, x: 0, y: 0 },
    { frame: 55, scale: 1.34, x: 0, y: -3 },
    { frame: 120, scale: 1.5, x: 0, y: -8 },
  ];

  return (
    <CameraRig keyframes={keyframes} backgroundColor={LightColors.background}>
      <div
        style={{
          width: 620,
          backgroundColor: LightColors.background,
          border: `1.5px solid ${LightColors.border}`,
          borderRadius: 22,
          padding: '20px 24px 24px',
          boxShadow: Shadows.cardElevated,
          fontFamily: 'Roboto, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            paddingBottom: 14,
            marginBottom: 18,
            borderBottom: `1px solid ${LightColors.borderSubtle}`,
          }}
        >
          <ArrowLeft size={22} color={LightColors.text} />
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: LightColors.text }}>
              Friday Board Game Night
            </div>
            <div style={{ fontSize: 12, color: LightColors.accent, marginTop: 1 }}>
              Live
            </div>
          </div>
          <div style={{ width: 22 }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 240 }}>
          {messages.map((m, i) => (
            <Bubble key={i} msg={m} frame={frame} fps={fps} />
          ))}
        </div>

        <div
          style={{
            marginTop: 18,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            border: `1px solid ${LightColors.borderSubtle}`,
            borderRadius: BorderRadius.md,
            padding: '10px 14px',
          }}
        >
          <span style={{ flex: 1, fontSize: 15, color: LightColors.accent }}>
            Type a message...
          </span>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: BorderRadius.sm,
              backgroundColor: LightColors.primary,
              color: '#FFFFFF',
              opacity: 0.3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Send size={15} />
          </div>
        </div>
      </div>
    </CameraRig>
  );
};

export const PayoffChatScene: React.FC = () => {
  const frame = useCurrentFrame(); // 0..180
  const { fps } = useVideoConfig();

  const typed = useTypedText('Same time next week?', 14, 54, 'type');
  const sent = frame >= 64;

  const replies: ChatBubble[] = [
    { sender: 'You', text: 'Same time next week?', isMe: true, appearFrame: 64 },
    { sender: 'Ananya', text: '100% yes ☕', appearFrame: 100 },
    { sender: 'Arjun', text: 'Already cleared Friday.', appearFrame: 118 },
    { sender: 'Sneha', text: 'Bringing masala chai & Catan!', appearFrame: 136 },
  ];

  const keyframes: CameraKeyframe[] = [
    { frame: 0, scale: 1.0, x: 0, y: 0 },
    { frame: 58, scale: 1.08, x: 0, y: -1 },
    { frame: 102, scale: 1.15, x: 0, y: -3 },
    { frame: 180, scale: 1.18, x: 0, y: -4 },
  ];

  // Top-left inside 640px card -> Send button center is (583, 580)
  const waypoints: CursorWaypoint[] = [
    { frame: 0, x: 460, y: 535, opacity: 0 },
    { frame: 44, x: 520, y: 565, opacity: 1 },
    { frame: 60, x: 583, y: 580, opacity: 1 },
    { frame: 74, x: 583, y: 580, opacity: 1 },
    { frame: 88, x: 583, y: 580, opacity: 0 },
  ];

  const memories = [
    { src: 'images/street.jpg', pos: 'center 35%' },
    { src: 'images/grid3_optimized.jpg', pos: 'center 30%' },
    { src: 'images/grid5_optimized.jpg', pos: 'center 25%' },
  ];

  return (
    <CameraRig keyframes={keyframes} backgroundColor={LightColors.background}>
      <div
        style={{
          width: 640,
          backgroundColor: LightColors.background,
          border: `1.5px solid ${LightColors.border}`,
          borderRadius: 22,
          padding: '22px 26px 24px',
          boxShadow: Shadows.cardElevated,
          fontFamily: 'Roboto, sans-serif',
          position: 'relative',
        }}
      >
        <div style={{ marginBottom: 16 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
            }}
          >
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: 1.2,
                textTransform: 'uppercase',
                color: LightColors.accent,
              }}
            >
              Memories · Rooftop Chai &amp; Board Games
            </span>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: LightColors.text }}>
              3 photos
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {memories.map((m, idx) => (
              <div
                key={idx}
                style={{
                  aspectRatio: '3 / 4',
                  borderRadius: BorderRadius.sm,
                  overflow: 'hidden',
                  border: `1px solid ${LightColors.borderSubtle}`,
                }}
              >
                <Img
                  src={staticFile(m.src)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: m.pos,
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            minHeight: 220,
            paddingTop: 14,
            borderTop: `1px solid ${LightColors.borderSubtle}`,
          }}
        >
          {replies.map((m, i) => (
            <Bubble key={i} msg={m} frame={frame} fps={fps} />
          ))}
        </div>

        <div
          style={{
            marginTop: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            border: `1.5px solid ${LightColors.border}`,
            borderRadius: BorderRadius.md,
            padding: '10px 14px',
          }}
        >
          <div style={{ flex: 1, fontSize: 16, color: LightColors.text }}>
            {!sent ? (
              <>
                {typed}
                <BlinkingCaret color={LightColors.primary} height={19} alwaysOnWhileTyping={frame >= 14 && frame < 54} />
              </>
            ) : (
              <span style={{ color: LightColors.accent }}>Type a message...</span>
            )}
          </div>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: BorderRadius.sm,
              backgroundColor: LightColors.primary,
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Send size={16} />
          </div>
        </div>

        <CursorLayer waypoints={waypoints} clickFrames={[64]} origin="top-left" />
      </div>
    </CameraRig>
  );
};
