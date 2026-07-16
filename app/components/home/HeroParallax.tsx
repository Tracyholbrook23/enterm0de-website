"use client";

import type { ReactNode } from "react";
import { useMotion } from "../motion/MotionProvider";
import { useScrollY } from "../motion/useScrollY";

/** Home-only hero parallax: fades the hero content out and drifts/scales
 * it down over the first 500px of scroll. */
export default function HeroParallax({ children }: { children: ReactNode }) {
  const y = useScrollY();
  const { boldness } = useMotion();

  const opacity = Math.min(1, Math.max(0, 1 - y / 500));
  const scale = Math.max(0.85, 1 - (y / 4000) * boldness);

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y * 0.35 * boldness}px) scale(${scale})`,
      }}
    >
      {children}
    </div>
  );
}
