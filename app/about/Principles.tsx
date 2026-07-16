"use client";

import { useState } from "react";
import TiltChip from "../components/motion/TiltChip";

const PRINCIPLES = [
  "Different environments change perspective.",
  "The right relationships open doors.",
  "One opportunity can change an entire trajectory.",
];

const ACCENT = "#d9a900";

export default function Principles() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      className="grid gap-3.5"
      style={{
        perspective: 800,
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      }}
    >
      {PRINCIPLES.map((text, i) => (
        <TiltChip
          key={text}
          accent={ACCENT}
          tone={500 + i * 40}
          active={active === i}
          onToggle={() => setActive((v) => (v === i ? null : i))}
          style={{ padding: "20px 18px", borderRadius: 10 }}
        >
          <span className="font-display text-[15px] font-bold leading-[1.4] tracking-[0.06em] text-electric-white/90">
            {text}
          </span>
        </TiltChip>
      ))}
    </div>
  );
}
