import type {CSSProperties} from "react";
import {theme} from "../theme";

type BrandMarkProps = {
  /** "light" = white logo for dark bg; "dark" = black logo for light bg. NEVER green per brand guidelines. */
  variant?: "light" | "dark";
  size?: number;
  showWordmark?: boolean;
  style?: CSSProperties;
};

/**
 * Faithful monochrome vector mark matching the InstaSupply shirt logo:
 * symmetric 3-arm rounded-cap curved triskelion inside a subtle circle badge.
 * Follows official instasupply.ca rule: strictly black or white, never green.
 */
export const BrandMark = ({
  variant = "light",
  size = 112,
  showWordmark = true,
  style,
}: BrandMarkProps) => {
  const fg = variant === "light" ? theme.white : theme.black;
  const badgeBg = variant === "light" ? "#262626" : "#EAE8E3";

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: size * 0.16,
        ...style,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="60" cy="60" r="56" fill={badgeBg} />
        <g transform="translate(60 60)">
          {[0, 120, 240].map((angle) => (
            <path
              key={angle}
              d="M 0 0 C 0 -14 14 -28 28 -22"
              stroke={fg}
              strokeWidth="12.5"
              strokeLinecap="round"
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
      </svg>
      {showWordmark ? (
        <span
          style={{
            fontFamily: theme.sans,
            fontWeight: 800,
            fontSize: size * 0.44,
            letterSpacing: "-0.035em",
            color: fg,
            lineHeight: 1,
          }}
        >
          InstaSupply
        </span>
      ) : null}
    </div>
  );
};
