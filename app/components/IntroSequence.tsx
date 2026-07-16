"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Phase = "boot" | "reveal" | "done";

export default function IntroSequence({
  children,
}: {
  children: React.ReactNode;
}) {
  const [phase, setPhase] = useState<Phase>("boot");

  useEffect(() => {
    const toReveal = setTimeout(() => setPhase("reveal"), 1900);
    const toDone = setTimeout(() => setPhase("done"), 2600);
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
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-void-black transition-opacity duration-700 ease-out ${
            phase === "reveal" ? "opacity-0" : "opacity-100"
          }`}
        >
          <Image
            src="/images/mode-logo-primary.png"
            alt="MØDE"
            width={280}
            height={280}
            priority
            className="intro-flicker h-44 w-44 sm:h-64 sm:w-64 md:h-72 md:w-72"
          />
          <span className="intro-tagline font-display text-xs font-semibold tracking-[0.4em] text-voltage-gold">
            ENTERING THE REALM
          </span>
        </button>
      )}
    </>
  );
}
