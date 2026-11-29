import React from 'react';
import { Img, staticFile } from 'remotion';
import { Persona } from '../data/personas';
import { LightColors } from '../theme/nayaabTokens';

interface UserAvatarProps {
  persona: Persona;
  size?: number;
  borderColor?: string;
  style?: React.CSSProperties;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  persona,
  size = 44,
  borderColor = LightColors.primary,
  style,
}) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: `1.5px solid ${borderColor}`,
        backgroundColor: LightColors.primary,
        color: '#FFFFFF',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        fontSize: Math.max(9, Math.round(size * 0.32)),
        fontWeight: 700,
        fontFamily: 'Roboto, sans-serif',
        ...style,
      }}
    >
      {persona.avatarPath ? (
        <Img
          src={staticFile(persona.avatarPath)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: persona.avatarPos ?? 'center 25%',
          }}
        />
      ) : (
        persona.initials
      )}
    </div>
  );
};
