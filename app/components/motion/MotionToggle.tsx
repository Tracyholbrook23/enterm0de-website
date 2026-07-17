"use client";

// The client-facing "Motion: Bold/Subtle" toggle button has been removed
// per request — motion is now pinned to Bold everywhere (see
// MotionProvider). This component is unused/unrendered; kept only so a
// future reintroduction of the toggle has somewhere to start from.

import { useMotion } from "./MotionProvider";

export default function MotionToggle() {
  const { intensity } = useMotion();

  return (
    <span
      className="fixed bottom-5 right-5 z-[70] hidden items-center gap-2 rounded-full border border-voltage-gold/40 bg-void-black/70 px-4 py-2 font-display text-[11px] font-semibold tracking-[0.15em] text-voltage-gold backdrop-blur-md"
      aria-hidden="true"
    >
      MOTION: {intensity === "bold" ? "BOLD" : "SUBTLE"}
    </span>
  );
}
