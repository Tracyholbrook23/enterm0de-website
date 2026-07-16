"use client";

import { useState, type MouseEvent } from "react";
import { playTone } from "../../lib/audio";
import Reveal from "../motion/Reveal";
import TLink from "../motion/TLink";

/** Closing CTA with a magnetic-hover "CONTACT US →" pill button — the
 * button translates a fraction of the way toward the cursor, capped by
 * the 0.3x offset math below. */
export default function CtaSection() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({ x: (e.clientX - cx) * 0.3, y: (e.clientY - cy) * 0.3 });
  };

  return (
    <Reveal
      as="section"
      className="flex w-full flex-col items-center gap-6 px-6 py-24 text-center"
    >
      <h2
        className="font-display font-bold text-electric-white"
        style={{ fontSize: "clamp(24px, 4vw, 40px)" }}
      >
        Ready to enter?
      </h2>
      <TLink
        href="/contact"
        onMouseMove={handleMove}
        onMouseLeave={() => setOffset({ x: 0, y: 0 })}
        onMouseEnter={() => playTone(480, 0.08, 0.05)}
        className="inline-block rounded-full bg-gradient-to-r from-voltage-gold to-electric-yellow px-10 py-4 font-display text-sm font-semibold tracking-[0.2em] text-void-black shadow-[0_10px_40px_-10px_rgba(245,217,10,0.5)]"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          transition: "transform 0.15s ease-out",
        }}
      >
        CONTACT US →
      </TLink>
    </Reveal>
  );
}
