"use client";

import { useState } from "react";
import TiltChip from "../components/motion/TiltChip";

const LANE_NAMES = [
  "Financial Markets",
  "Business Strategy",
  "E-Commerce / TikTok Shop",
  "Content / Branding",
  "Real Estate",
  "Credit / Wealth Education",
  "Culinary",
  "Sports Education",
];

const ACCENT = "#3ddc84";

export default function Lanes() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      className="grid grid-cols-2 gap-3 sm:grid-cols-4"
      style={{ perspective: 800 }}
    >
      {LANE_NAMES.map((name, i) => (
        <TiltChip
          key={name}
          accent={ACCENT}
          tone={560 + i * 35}
          offsetY={i % 2 === 0 ? 0 : 16}
          active={active === i}
          onToggle={() => setActive((v) => (v === i ? null : i))}
          style={{ padding: "16px 14px" }}
        >
          <span className="pointer-events-none absolute -bottom-2.5 -right-1 font-display text-5xl font-bold text-white/5">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="relative mb-1 block font-display text-[11px] font-bold tracking-[0.15em] text-electric-white/40">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="relative block font-body text-[13px] text-electric-white/85">
            {name}
          </span>
        </TiltChip>
      ))}
    </div>
  );
}
