"use client";

import { useScrollY } from "../motion/useScrollY";

/** Bouncing "SCROLL ⌄" cue at the bottom of the hero, fades out as the
 * user scrolls. Absolutely positioned within the hero section — not
 * affected by the hero's own parallax transform. */
export default function ScrollCue() {
  const y = useScrollY();
  const opacity = Math.min(1, Math.max(0, 1 - y / 140));

  return (
    <div
      className="pointer-events-none absolute bottom-9 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5"
      style={{ opacity }}
    >
      <span className="font-display text-[11px] tracking-[0.3em] text-electric-white/40">
        SCROLL
      </span>
      <span
        className="text-lg text-voltage-gold"
        style={{ display: "inline-block", animation: "chevron-bounce 1.6s ease-in-out infinite" }}
      >
        ⌄
      </span>
    </div>
  );
}
