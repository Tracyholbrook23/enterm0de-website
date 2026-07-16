"use client";

import { playTone } from "../../lib/audio";
import { useMotion } from "./MotionProvider";

/** Client-facing "Motion: Bold/Subtle" pill, fixed bottom-right on every
 * page. Toggling scales down hero parallax distance, reveal travel
 * distance, and background particle count/lightning frequency — nothing
 * is ever hidden, only the amplitude changes. */
export default function MotionToggle() {
  const { intensity, toggle } = useMotion();

  return (
    <button
      type="button"
      onClick={() => {
        toggle();
        playTone(840, 0.05, 0.032);
      }}
      onMouseEnter={() => playTone(840, 0.05, 0.032)}
      aria-label="Toggle motion intensity"
      className="fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-full border border-voltage-gold/40 bg-void-black/70 px-4 py-2 font-display text-[11px] font-semibold tracking-[0.15em] text-voltage-gold backdrop-blur-md transition-colors hover:border-electric-yellow hover:text-electric-yellow"
    >
      <span className="h-[7px] w-[7px] rounded-full bg-voltage-gold shadow-[0_0_8px_#d9a900]" />
      MOTION: {intensity === "bold" ? "BOLD" : "SUBTLE"}
    </button>
  );
}
