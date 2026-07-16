"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";

export type Dimension = {
  name: string;
  tagline: string;
  subline?: string;
  href: string;
  locked: boolean;
  /** Looks locked (dimmed, "Activating Soon") but is still clickable — for a
   * preview/teaser page rather than the full, finished dimension. */
  teaser?: boolean;
  accent: string;
  image: string | null;
  index: string;
};

const VOID = "#050505";
const GRAPHITE = "#171717";

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h,
    16,
  );
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgba(hex: string, a: number) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

export default function DimensionCard({
  d,
  i,
}: {
  d: Dimension;
  i: number;
}) {
  const [hovered, setHovered] = useState(false);
  const clickable = !d.locked || d.teaser === true;
  const isHover = clickable && hovered;

  const baseBg = d.image
    ? `linear-gradient(180deg, ${rgba(VOID, 0.72)}, ${rgba(VOID, 0.93)}), url(${d.image}) center/cover no-repeat, ${GRAPHITE}`
    : `radial-gradient(circle at 30% 20%, ${rgba(d.accent, 0.16)}, transparent 65%), ${GRAPHITE}`;
  const hoverBg = d.image
    ? `linear-gradient(180deg, ${rgba(VOID, 0.45)}, ${rgba(VOID, 0.85)}), url(${d.image}) center/cover no-repeat, ${GRAPHITE}`
    : `radial-gradient(circle at 30% 20%, ${rgba(d.accent, 0.32)}, transparent 65%), ${GRAPHITE}`;

  const cardStyle: CSSProperties = {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    minHeight: "clamp(200px, 40vw, 252px)",
    padding: "clamp(18px, 4vw, 26px) clamp(16px, 4vw, 22px) clamp(16px, 4vw, 22px)",
    borderRadius: "18px",
    border: `1px solid ${
      isHover
        ? rgba(d.accent, 0.7)
        : d.locked
          ? "rgba(255,255,255,0.08)"
          : rgba(d.accent, 0.28)
    }`,
    background: isHover ? hoverBg : baseBg,
    textDecoration: "none",
    overflow: "hidden",
    filter: d.locked ? "saturate(0.35) brightness(0.75)" : "none",
    opacity: d.locked ? 0.75 : 1,
    cursor: clickable ? "pointer" : "not-allowed",
    pointerEvents: clickable ? "auto" : "none",
    boxShadow: isHover
      ? `0 20px 45px -18px ${rgba(d.accent, 0.55)}, 0 0 0 1px ${rgba(d.accent, 0.15)} inset`
      : "0 0 0 rgba(0,0,0,0)",
    transform: isHover ? "translateY(-8px)" : "translateY(0)",
    transition:
      "transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, background 0.35s ease",
    animation: `cardFadeUp 0.6s ease ${0.15 + i * 0.08}s both`,
  };

  const content = (
    <>
      <span
        style={{
          position: "absolute",
          top: 16,
          right: 18,
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: 13,
          letterSpacing: "0.1em",
          color: d.locked ? "rgba(245,245,245,0.25)" : rgba(d.accent, 0.85),
        }}
      >
        {d.index}
      </span>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: d.locked
            ? "rgba(255,255,255,0.12)"
            : `linear-gradient(90deg, transparent, ${d.accent}, transparent)`,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 8,
          flex: 1,
        }}
      >
        {d.locked && (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            style={{ color: "rgba(245,245,245,0.4)", marginBottom: 2 }}
          >
            <rect
              x="5"
              y="11"
              width="14"
              height="9"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M8 11V7.5a4 4 0 0 1 8 0V11"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        )}
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 20,
            letterSpacing: "0.1em",
            color: "#F5F5F5",
            margin: 0,
            lineHeight: 1.25,
          }}
        >
          {d.name}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 13,
            color: "rgba(245,245,245,0.6)",
            margin: 0,
          }}
        >
          {d.tagline}
        </p>
        {d.subline && (
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.04em",
              color: rgba(d.accent, 0.85),
              margin: 0,
            }}
          >
            {d.subline}
          </p>
        )}
        {d.locked ? (
          <span
            style={{
              marginTop: 10,
              padding: "6px 14px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.15)",
              fontFamily: "var(--font-body)",
              fontSize: 10,
              fontWeight: 500,
              letterSpacing: "0.2em",
              color: "rgba(245,245,245,0.5)",
            }}
          >
            Activating Soon
          </span>
        ) : (
          <span
            style={{
              marginTop: 10,
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "var(--font-body)",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: d.accent,
            }}
          >
            Enter
            <span
              style={{
                display: "inline-block",
                transition: "transform 0.3s ease",
                transform: isHover ? "translateX(4px)" : "translateX(0)",
              }}
            >
              →
            </span>
          </span>
        )}
      </div>
    </>
  );

  if (!clickable) {
    return (
      <div style={cardStyle} aria-disabled="true">
        {content}
      </div>
    );
  }

  return (
    <Link
      href={d.href}
      style={cardStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
    >
      {content}
    </Link>
  );
}
