"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ElectricField from "./ElectricField";

type Phase = "boot" | "reveal" | "done";

// Module-scoped (in-memory) flag — NOT sessionStorage. This only resets when
// the browser actually reloads/re-fetches the page (real page load or a
// manual refresh, which re-runs this module from scratch). It survives
// client-side <Link> navigation to a dimension and back to "/", since that
// doesn't reload the JS. sessionStorage would have been wrong here: it
// persists across a manual refresh too, so the intro would only ever play
// once until the tab was closed — which isn't what we want.
let hasPlayedIntro = false;

export default function IntroSequence({
  children,
}: {
  children: React.ReactNode;
}) {
  const [phase, setPhase] = useState<Phase>("boot");

  useEffect(() => {
    if (hasPlayedIntro) {
      const toDone = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(toDone);
    }
    hasPlayedIntro = true;

    const toReveal = setTimeout(() => setPhase("reveal"), 3300);
    const toDone = setTimeout(() => setPhase("done"), 4000);
    return () => {
      clearTimeout(toReveal);
      clearTimeout(toDone);
    };
  }, []);

  const skip = () => setPhase("done");

  return (
    <>
      {children}
      {phase !== "done" && (
        <button
          type="button"
          onClick={skip}
          aria-label="Skip intro"
          className={`intro-safety-net fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 overflow-hidden bg-void-black transition-opacity duration-700 ease-out ${
            phase === "reveal" ? "opacity-0" : "opacity-100"
          }`}
        >
          <ElectricField />
          <div className="intro-flash pointer-events-none absolute inset-0" />
          <Image
            src="/images/mode-logo-primary.png"
            alt="MØDE"
            width={1536}
            height={1024}
            priority
            className="intro-flicker relative z-10 h-[min(66vw,78vh)] w-auto"
          />
          <span className="intro-tagline relative z-10 font-display text-xs font-semibold tracking-[0.4em] text-voltage-gold">
            ENTERING THE REALM
          </span>
        </button>
      )}
    </>
  );
}
