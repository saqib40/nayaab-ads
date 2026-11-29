import React from 'react';
import { Battery, Signal, Wifi } from 'lucide-react';

export const PHONE_W = 390;
export const PHONE_H = 844;

interface PhoneFrameProps {
  children: React.ReactNode;
  darkStatusBar?: boolean;
  overlay?: React.ReactNode;
  pointer?: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * True 390x844 iPhone geometry rendered crisp for 16:9 macro camera framing.
 * Coordinates inside `children` / `pointer` are exact 390x844 phone pixels.
 */
export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  darkStatusBar = false,
  overlay,
  pointer,
  style,
}) => {
  const statusColor = darkStatusBar ? '#FFFFFF' : '#111111';

  return (
    <div
      style={{
        width: PHONE_W + 20,
        height: PHONE_H + 20,
        borderRadius: 56,
        backgroundColor: '#18181B',
        padding: 10,
        boxShadow: '0 32px 80px rgba(0,0,0,0.22), 0 0 0 1.5px rgba(255,255,255,0.14) inset',
        position: 'relative',
        flexShrink: 0,
        ...style,
      }}
    >
      {/* Screen Glass */}
      <div
        style={{
          width: PHONE_W,
          height: PHONE_H,
          borderRadius: 46,
          backgroundColor: '#FFFFFF',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: 'Roboto, sans-serif',
        }}
      >
        {/* iOS Status Bar + Dynamic Island (height 48px) */}
        <div
          style={{
            height: 48,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            zIndex: 40,
            flexShrink: 0,
            color: statusColor,
          }}
        >
          <span style={{ fontSize: 13.5, fontWeight: 700, letterSpacing: -0.2 }}>9:41</span>

          {/* Dynamic Island */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 10,
              marginLeft: -52,
              width: 104,
              height: 28,
              borderRadius: 999,
              backgroundColor: '#000000',
            }}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Signal size={13} />
            <Wifi size={13} />
            <Battery size={16} />
          </div>
        </div>

        {/* App Viewport (390 x 796) */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {children}
        </div>

        {/* Home Indicator */}
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            left: '50%',
            marginLeft: -60,
            width: 120,
            height: 4.5,
            borderRadius: 999,
            backgroundColor: darkStatusBar ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.28)',
            zIndex: 45,
            pointerEvents: 'none',
          }}
        />

        {/* Top-level overlay (notifications, bottom sheets) */}
        {overlay}

        {/* Touch pointer inside exact 390x844 phone coordinates */}
        {pointer}
      </div>
    </div>
  );
};
