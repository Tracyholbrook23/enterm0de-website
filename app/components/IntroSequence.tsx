"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ElectricField from "./ElectricField";
import { LightSpeed } from "./ui/light-speed";
import { playLightningStrike, unlockAudio } from "../lib/audio";

type Phase = "gate" | "boot" | "reveal" | "done";

// Module-scoped (in-memory) flag — NOT sessionStorage. This only resets when
// the browser actually reloads/re-fetches the page (real page load or a
// manual refresh, which re-runs this module from scratch). It survives
// client-side <Link> navigation to a dimension and back to "/", since that
// doesn't reload the JS. sessionStorage would have been wrong here: it
// persists across a manual refresh too, so the intro would only ever play
// once until the tab was closed — which isn't what we want.
let hasPlayedIntro = false;

// Matches the brightness-spike beats in the .intro-flicker / .intro-flash
// CSS keyframes (globals.css power-on-flicker, 2.6s total) — same moments,
// tapering intensity, so the strike sounds land on the visual flashes.
const STRIKE_BEATS = [
  { delay: 156, intensity: 1 },
  { delay: 416, intensity: 0.75 },
  { delay: 702, intensity: 0.6 },
  { delay: 1040, intensity: 0.45 },
  { delay: 1768, intensity: 0.35 },
];

export default function IntroSequence({
  children,
}: {
  children: React.ReactNode;
}) {
  // Always starts at "gate" on both server and client render (avoids a
  // hydration mismatch) — the effect below skips straight to "done" post-
  // hydration if this is a repeat client-side visit, not a real reload.
  const [phase, setPhase] = useState<Phase>("gate");

  useEffect(() => {
    if (hasPlayedIntro) {
      const toDone = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(toDone);
    }
  }, []);

  // Requires a real tap/click before the flicker sequence plays. This is
  // deliberate: browsers block audio until the page has had a user
  // gesture, so gating the whole intro behind one guarantees the
  // lightning-strike sounds play in full, rather than only whichever beats
  // happen to land after an incidental mid-sequence click.
  const enter = () => {
    if (phase !== "gate") return;
    hasPlayedIntro = true;
    unlockAudio();
    setPhase("boot");

    setTimeout(() => setPhase("reveal"), 3300);
    setTimeout(() => setPhase("done"), 4000);
    STRIKE_BEATS.forEach(({ delay, intensity }) =>
      setTimeout(() => playLightningStrike(intensity), delay),
    );
  };

  const skip = () => setPhase("done");

  if (phase === "done") {
    return <>{children}</>;
  }

  return (
    <>
      {children}
      <button
        type="button"
        onClick={phase === "gate" ? enter : skip}
        aria-label={phase === "gate" ? "Tap to enter the realm" : "Skip intro"}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 overflow-hidden bg-void-black transition-opacity duration-700 ease-out ${
          phase !== "gate" ? "intro-safety-net" : ""
        } ${phase === "reveal" ? "opacity-0" : "opacity-100"}`}
      >
        {phase === "gate" ? (
          <ElectricField />
        ) : (
          <LightSpeed className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-hidden" />
        )}
        {phase !== "gate" && (
          <div className="intro-flash pointer-events-none absolute inset-0" />
        )}
        <Image
          src="/images/mode-logo-primary.png"
          alt="MØDE"
          width={1536}
          height={1024}
          priority
          className={`relative z-10 h-[min(66vw,78vh)] w-auto ${
            phase === "gate" ? "opacity-90" : "intro-flicker"
          }`}
        />
        <span
          className={`relative z-10 font-display text-xs font-semibold tracking-[0.4em] text-voltage-gold ${
            phase === "gate" ? "animate-pulse" : "intro-tagline"
          }`}
        >
          {phase === "gate" ? "TAP TO ENTER THE REALM" : "ENTERING THE REALM"}
        </span>
      </button>
    </>
  );
}
