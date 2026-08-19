"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { playTone } from "../lib/audio";
import { useMotion } from "../components/motion/MotionProvider";

const TILT_MAX_DEG = 7;

/** Same touch-safe hover gate used on CoreExperiences/ChooseYourPath — real
 * mouse/trackpad devices get the cursor-tilt, touch devices never enter the
 * hover state so cards stay flat and text stays readable on tap. */
function useCanHover() {
  const [canHover, setCanHover] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(hover: hover) and (pointer: fine)").matches
      : false,
  );
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const handler = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return canHover;
}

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

export type FeatureItem = { title: string; desc: string };

function FeatureCard({
  item,
  i,
  accent,
}: {
  item: FeatureItem;
  i: number;
  accent: string;
}) {
  const [fx, setFx] = useState({ rx: 0, ry: 0, mx: 150, my: 150, hover: false });
  const { boldness } = useMotion();
  const canHover = useCanHover();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover) return;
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
  const handleLeave = () => {
    if (!canHover) return;
    setFx((prev) => ({ ...prev, rx: 0, ry: 0, hover: false }));
  };
  const handleEnter = () => {
    if (!canHover) return;
    playTone(520 + i * 45, 0.05, 0.04);
  };

  const glowBackground = `radial-gradient(220px circle at ${fx.mx}px ${fx.my}px, ${rgba(accent, 0.22)}, transparent 60%)`;

  const cardStyle: CSSProperties = {
    position: "relative",
    overflow: "hidden",
    borderRadius: 14,
    border: `1px solid ${fx.hover ? rgba(accent, 0.55) : "rgba(255,255,255,0.1)"}`,
    background: fx.hover ? rgba(accent, 0.06) : "rgba(255,255,255,0.02)",
    transform: `perspective(900px) rotateX(${fx.rx}deg) rotateY(${fx.ry}deg) translateZ(${fx.hover ? 8 : 0}px)`,
    transition: "transform 0.2s cubic-bezier(.2,.8,.2,1), border-color 0.3s ease, background 0.3s ease",
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={handleEnter}
      style={cardStyle}
      className="px-5 py-5"
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: glowBackground,
          opacity: fx.hover ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="mb-1.5 flex items-center gap-2">
          <span
            className="font-display text-[11px] font-bold tracking-[0.1em]"
            style={{ color: accent }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-[14px] font-bold text-electric-white">
            {item.title}
          </h3>
        </div>
        <p className="font-body text-[12.5px] leading-[1.55] text-electric-white/65">
          {item.desc}
        </p>
      </div>
    </div>
  );
}

export default function AnimatedFeatureGrid({
  items,
  accent,
}: {
  items: FeatureItem[];
  accent: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: 800 }}>
      {items.map((item, i) => (
        <FeatureCard key={item.title} item={item} i={i} accent={accent} />
      ))}
    </div>
  );
}
