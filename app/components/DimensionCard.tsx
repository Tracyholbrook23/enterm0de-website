"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { playTone } from "../lib/audio";
import { useMotion } from "./motion/MotionProvider";
import TLink from "./motion/TLink";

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
  /** Skip the accent-tinted gradient wash, glow shadows, and text glow —
   * card stays flat/neutral with just a solid accent color on borders,
   * labels, and the top bar. Used for Trading (2026-08-19: cut per Tracy,
   * no purple/blue gradients or glow rings sitewide). */
  flatAccent?: boolean;
  image: string | null;
  index: string;
};

const VOID = "#050505";
const GRAPHITE = "#171717";
const TILT_MAX_DEG = 18;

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
  revealed = true,
}: {
  d: Dimension;
  i: number;
  /** Whether the parent grid has scrolled into view — gates the initial
   * fade/rise-in entrance. Defaults to true so the card still works
   * standalone. */
  revealed?: boolean;
}) {
  const [fx, setFx] = useState({ rx: 0, ry: 0, mx: 150, my: 150, hover: false });
  // Once the entrance (fade/rise-in) animation has finished playing for
  // this card, hover interactions switch to a fast, delay-free transition.
  // Without this, every hover tilt would inherit the same per-card stagger
  // delay used for the entrance (i * 0.1s) — meaning cards further down
  // the stagger (Trading, Performance, Senegal) would feel laggy/broken
  // compared to the first card, forever, not just on entrance.
  const [settled, setSettled] = useState(false);
  const { boldness } = useMotion();
  const clickable = !d.locked || d.teaser === true;
  const isHover = clickable && fx.hover;

  useEffect(() => {
    if (!revealed) return;
    const t = setTimeout(() => setSettled(true), i * 100 + 550);
    return () => clearTimeout(t);
  }, [revealed, i]);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!clickable) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const deg = TILT_MAX_DEG * boldness;
    setFx({
      rx: -((my - cy) / cy) * deg,
      ry: ((mx - cx) / cx) * deg,
      mx,
      my,
      hover: true,
    });
  };
  const handleLeave = () => setFx((prev) => ({ ...prev, rx: 0, ry: 0, hover: false }));
  const handleEnter = () => clickable && playTone(560 + i * 70, 0.06, 0.045);

  const photoLayer = d.image ? `url(${d.image}) center/cover no-repeat, ` : "";
  const scrimTop = d.image ? (isHover ? 0.45 : 0.68) : 0;
  const scrimBottom = d.image ? (isHover ? 0.85 : 0.93) : 0;

  const baseBg = d.flatAccent
    ? d.locked
      ? `${photoLayer}${GRAPHITE}`
      : d.image
        ? `linear-gradient(180deg, ${rgba(VOID, scrimTop)}, ${rgba(VOID, scrimBottom)}), ${photoLayer}${GRAPHITE}`
        : GRAPHITE
    : d.locked
      ? `radial-gradient(circle at 30% 15%, ${rgba(d.accent, 0.12)}, transparent 65%), ${photoLayer}${GRAPHITE}`
      : d.image
        ? `linear-gradient(180deg, ${rgba(VOID, scrimTop)}, ${rgba(VOID, scrimBottom)}), radial-gradient(circle at 30% 10%, ${rgba(d.accent, isHover ? 0.4 : 0.24)}, transparent 70%), ${photoLayer}${GRAPHITE}`
        : isHover
          ? `radial-gradient(circle at 30% 10%, ${rgba(d.accent, 0.5)}, transparent 70%), ${GRAPHITE}`
          : `radial-gradient(circle at 30% 10%, ${rgba(d.accent, 0.32)}, transparent 70%), ${GRAPHITE}`;

  const borderColor = d.locked
    ? "rgba(255,255,255,0.08)"
    : isHover
      ? d.accent
      : rgba(d.accent, 0.55);

  const boxShadow = !d.flatAccent && isHover
    ? `0 0 0 1px ${rgba(d.accent, 0.3)} inset`
    : "none";

  const glowBackground = d.flatAccent
    ? "none"
    : `radial-gradient(280px circle at ${fx.mx}px ${fx.my}px, ${rgba(d.accent, 0.45)}, transparent 60%)`;

  const restTransform = `translateY(${70 * boldness}px)`;
  const activeTransform = `perspective(800px) rotateX(${fx.rx}deg) rotateY(${fx.ry}deg) translateZ(${isHover ? 40 : 0}px) scale(${isHover ? 1.04 : 1})`;

  const cardStyle: CSSProperties = {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    minHeight: "clamp(200px, 40vw, 270px)",
    padding: "clamp(18px, 4vw, 26px) clamp(16px, 4vw, 22px) clamp(16px, 4vw, 22px)",
    borderRadius: "20px",
    border: `1px solid ${borderColor}`,
    background: baseBg,
    textDecoration: "none",
    overflow: "hidden",
    opacity: revealed ? (d.locked ? 0.75 : 1) : 0,
    cursor: clickable ? "pointer" : "not-allowed",
    pointerEvents: clickable ? "auto" : "none",
    boxShadow,
    transform: revealed ? activeTransform : restTransform,
    transition: settled
      ? "transform 0.2s cubic-bezier(.2,.8,.2,1), box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease"
      : `transform 0.5s cubic-bezier(.2,.8,.2,1) ${i * 0.1}s, opacity 0.6s ease ${i * 0.1}s, box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease`,
  };

  const content = (
    <>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: glowBackground,
          opacity: isHover ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />
      <span
        style={{
          position: "absolute",
          top: 16,
          right: 18,
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: "0.1em",
          color: d.locked ? "rgba(245,245,245,0.25)" : d.accent,
          textShadow: d.locked || d.flatAccent ? "none" : `0 0 12px ${d.accent}`,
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
          height: 4,
          background: d.locked
            ? "rgba(255,255,255,0.12)"
            : d.flatAccent
              ? d.accent
              : `linear-gradient(90deg, transparent, ${d.accent}, transparent)`,
          boxShadow: d.locked || d.flatAccent ? "none" : `0 0 16px ${d.accent}`,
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
            fontSize: 21,
            letterSpacing: "0.1em",
            color: "#F5F5F5",
            margin: 0,
            lineHeight: 1.25,
            textShadow: d.locked || d.flatAccent ? "none" : `0 0 22px ${d.accent}`,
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
    <TLink
      href={d.href}
      warp
      style={cardStyle}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={handleEnter}
    >
      {content}
    </TLink>
  );
}
