"use client";

import { useState } from "react";
import Image from "next/image";
import { playTone } from "../lib/audio";
import TLink from "./motion/TLink";

const LINKS: { name: string; href: string; locked?: boolean }[] = [
  { name: "HOME", href: "/" },
  { name: "1HOUSE", href: "/1house" },
  { name: "TRADING", href: "/trading" },
  { name: "PERFORMANCE", href: "/basketball-training" },
  { name: "EVENTS", href: "/performance" },
  { name: "MARKETPLACE", href: "/senegal" },
  { name: "ABOUT", href: "/about" },
];

const navHover = () => playTone(760, 0.05, 0.032);

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-void-black/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
        <TLink href="/" className="flex items-center gap-2" aria-label="MØDE — Home">
          <Image
            src="/images/mode-logo-primary.png"
            alt=""
            width={1536}
            height={1024}
            className="h-7 w-auto"
          />
        </TLink>

        <nav className="hidden items-center gap-7 sm:flex">
          {LINKS.map((link) =>
            link.locked ? (
              <span
                key={link.name}
                className="cursor-not-allowed font-body text-xs tracking-[0.2em] text-electric-white/30"
              >
                {link.name}
              </span>
            ) : (
              <TLink
                key={link.name}
                href={link.href}
                onMouseEnter={navHover}
                className="font-body text-xs tracking-[0.2em] text-electric-white/70 transition-colors hover:text-electric-yellow"
              >
                {link.name}
              </TLink>
            ),
          )}
          <TLink
            href="/contact"
            onMouseEnter={navHover}
            className="rounded-full border border-voltage-gold/40 px-4 py-1.5 font-body text-xs tracking-[0.2em] text-voltage-gold transition-colors hover:border-electric-yellow hover:text-electric-yellow"
          >
            CONTACT
          </TLink>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 sm:hidden"
        >
          <span
            className={`h-px w-5 bg-electric-white transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-5 bg-electric-white transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/5 px-4 pb-4 sm:hidden">
          {LINKS.map((link) =>
            link.locked ? (
              <span
                key={link.name}
                className="cursor-not-allowed py-2 font-body text-xs tracking-[0.2em] text-electric-white/30"
              >
                {link.name}
              </span>
            ) : (
              <TLink
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 font-body text-xs tracking-[0.2em] text-electric-white/70 hover:text-electric-yellow"
              >
                {link.name}
              </TLink>
            ),
          )}
          <TLink
            href="/contact"
            onClick={() => setOpen(false)}
            className="py-2 font-body text-xs tracking-[0.2em] text-voltage-gold"
          >
            CONTACT
          </TLink>
        </nav>
      )}
    </header>
  );
}
