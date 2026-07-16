"use client";

import { useState } from "react";
import TiltChip from "../components/motion/TiltChip";

const FOCUS_AREAS = [
  "Market education and analysis",
  "Price action and market structure",
  "Risk management",
  "Trading psychology and discipline",
  "Live learning and community",
  "Lessons and insights from experienced traders and high-level earners",
  "Documenting the journey from student to mastery",
];

const ACCENT = "#22d3ee";

export default function FocusAreas() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      className="grid grid-cols-1 gap-3 text-left sm:grid-cols-2"
      style={{ perspective: 800 }}
    >
      {FOCUS_AREAS.map((text, i) => (
        <TiltChip
          key={text}
          accent={ACCENT}
          tone={640 + i * 35}
          active={active === i}
          onToggle={() => setActive((v) => (v === i ? null : i))}
          style={{ padding: "14px 16px" }}
        >
          <span className="font-body text-[13px] text-electric-white/80">
            {text}
          </span>
        </TiltChip>
      ))}
    </div>
  );
}
