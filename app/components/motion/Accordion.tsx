"use client";

import { useState, type ReactNode } from "react";

export type AccordionItem = {
  q: string;
  a: ReactNode;
};

/** Click-to-expand FAQ accordion (design handoff: 1House/Trading/Performance
 * redesign) — one open row at a time, +/- indicator, max-height + opacity
 * transition rather than a hard show/hide. Reused on both the 1House and
 * Trading FAQ sections. */
export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-t border-white/10">
            <button
              type="button"
              onClick={() => setOpen((v) => (v === i ? null : i))}
              className="flex w-full items-center justify-between gap-4 py-[22px] text-left"
              aria-expanded={isOpen}
            >
              <span className="font-display text-[17px] font-semibold text-electric-white">
                {item.q}
              </span>
              <span className="flex-none text-xl text-electric-white/40">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div
              className="overflow-hidden transition-all duration-300 ease-out"
              style={{
                maxHeight: isOpen ? "280px" : "0px",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <p className="mb-[22px] font-body text-sm leading-relaxed text-electric-white/60">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
