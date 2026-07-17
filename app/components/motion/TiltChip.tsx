"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { playTone } from "../../lib/audio";
import { useMotion } from "./MotionProvider";

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgba(hex: string, a: number) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/** Small interactive "chip" used for 1House Lanes, Trading Focus areas,
 * and About Principles: a true 3D cursor-tilt on hover (same perspective
 * + lift treatment as the home dimension cards), a quiet hover tone, and
 * a click-to-spotlight toggle (accent border/glow/scale) that's purely
 * visual and persists until toggled off. */
export default function TiltChip({
  accent,
  tone,
  maxDeg = 18,
  offsetY = 0,
  active,
  onToggle,
  className,
  style,
  children,
}: {
  accent: string;
  tone: number;
  maxDeg?: number;
  offsetY?: number;
  active: boolean;
  onToggle: () => void;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const [fx, setFx] = useState({ rx: 0, ry: 0, hover: false });
  const { boldness } = useMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const deg = maxDeg * boldness;
    setFx({
      ry: ((mx - cx) / cx) * deg,
      rx: -((my - cy) / cy) * deg,
      hover: true,
    });
  };
  const handleLeave = () => setFx({ rx: 0, ry: 0, hover: false });
  const handleClick = () => {
    onToggle();
    playTone(tone, 0.05, 0.032);
  };

  const borderColor = active
    ? rgba(accent, 0.6)
    : fx.hover
      ? "rgba(255,255,255,0.22)"
      : "rgba(255,255,255,0.1)";
  const background = active ? rgba(accent, 0.08) : "rgba(255,255,255,0.03)";
  const boxShadow = active
    ? `0 16px 34px -18px ${rgba(accent, 0.5)}`
    : fx.hover
      ? "0 12px 26px -16px rgba(0,0,0,0.5)"
      : "none";
  const scale = active ? 1.05 : fx.hover ? 1.04 : 1;
  const liftZ = fx.hover ? 30 : 0;

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={() => playTone(tone, 0.045, 0.028)}
      onClick={handleClick}
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        textAlign: "left",
        borderRadius: 8,
        border: `1px solid ${borderColor}`,
        background,
        boxShadow,
        transform: `translateY(${offsetY}px) perspective(800px) rotateX(${fx.rx}deg) rotateY(${fx.ry}deg) translateZ(${liftZ}px) scale(${scale})`,
        transition:
          "transform .2s ease, border-color .25s ease, background .25s ease, box-shadow .25s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
