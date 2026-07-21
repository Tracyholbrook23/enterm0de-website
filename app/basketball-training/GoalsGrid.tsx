"use client";

import { useState } from "react";
import TiltChip from "../components/motion/TiltChip";

const ACCENT = "#f5a623";

type Goal = {
  num: string;
  title: string;
  items: string[];
};

const GOALS: Goal[] = [
  {
    num: "01",
    title: "For Kids",
    items: ["Build fundamentals", "Develop confidence", "Learn how to play", "Fall in love with basketball"],
  },
  {
    num: "02",
    title: "For Developing Athletes",
    items: ["Identify weaknesses", "Sharpen skills", "Understand the game", "Prepare for higher competition"],
  },
  {
    num: "03",
    title: "For Serious Players",
    items: ["Train with purpose", "Study film", "Improve decision-making", "Develop basketball IQ"],
  },
  {
    num: "04",
    title: "For Adult Hoopers",
    items: ["Get back in shape", "Get shots up", "Compete", "Have fun playing again"],
  },
  {
    num: "05",
    title: "For Anyone Who Wants to Move",
    items: ["Run, train, recover, stretch", "Build healthier habits", "Stay accountable"],
  },
];

/** Same interactive tilt/glow/click-toggle treatment as the Trading page's
 * FocusAreas chips — swapped in here because the original plain
 * border/bg-white-2% cards read as flat, low-contrast, and lifeless next
 * to the rest of the page (Tracy's feedback, 2026-07-20). */
export default function GoalsGrid() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      className="grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-3"
      style={{ perspective: 800 }}
    >
      {GOALS.map((goal, i) => (
        <TiltChip
          key={goal.title}
          accent={ACCENT}
          tone={600 + i * 40}
          active={active === i}
          onToggle={() => setActive((v) => (v === i ? null : i))}
          maxDeg={10}
          style={{ padding: "24px 24px" }}
          className={i === GOALS.length - 1 ? "sm:col-span-2 lg:col-span-1" : undefined}
        >
          <div className="mb-3 flex items-center gap-2.5">
            <span
              className="font-display text-xs font-bold tracking-[0.15em]"
              style={{ color: ACCENT }}
            >
              {goal.num}
            </span>
            <h3 className="font-display text-base font-bold text-electric-white">
              {goal.title}
            </h3>
          </div>
          <ul className="flex flex-col gap-1.5">
            {goal.items.map((item) => (
              <li
                key={item}
                className="font-body text-[13.5px] leading-[1.5] text-electric-white/80"
              >
                {item}
              </li>
            ))}
          </ul>
        </TiltChip>
      ))}
    </div>
  );
}
