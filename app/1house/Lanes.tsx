"use client";

import { useState } from "react";
import Image from "next/image";

const LANES = [
  {
    name: "Financial Markets",
    blurb:
      "Live sessions on trading, market structure, and building real financial literacy.",
    src: "/images/lane-financial-markets.jpg",
  },
  {
    name: "Business Strategy",
    blurb:
      "Frameworks and mentorship for building, scaling, and running a business.",
    src: "/images/lane-business-strategy.jpg",
  },
  {
    name: "E-Commerce / TikTok Shop",
    blurb: "Hands-on guidance for launching and growing an online store.",
    src: "/images/lane-ecommerce.jpg",
  },
  {
    name: "Content / Branding",
    blurb: "Sharpen your voice, visuals, and content strategy as a creator.",
    src: "/images/lane-content-branding.jpg",
  },
  {
    name: "Real Estate",
    blurb: "Education on investing, financing, and building in real estate.",
    src: "/images/lane-real-estate.jpg",
  },
  {
    name: "Credit / Wealth Education",
    blurb: "Credit fundamentals and long-term wealth-building habits.",
    src: "/images/lane-credit-wealth.jpg",
  },
  {
    name: "Culinary",
    blurb: "Community and craft for anyone building in food and hospitality.",
    src: "/images/lane-culinary.jpg",
  },
  {
    name: "Sports Education",
    blurb: "Training, development, and mindset for athletes at every level.",
    src: "/images/lane-sports.jpg",
  },
];

/** 1House Lanes grid (design handoff: 1House/Trading/Performance redesign)
 * — full-bleed photo cards with a bottom gradient overlay, number + name,
 * click-to-expand blurb (max-height/opacity, ~0.3s). Hover is a plain lift
 * + border brighten only, no colored glow, per client direction. */
export default function Lanes() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {LANES.map((lane, i) => {
        const isActive = active === i;
        return (
          <button
            key={lane.name}
            type="button"
            onClick={() => setActive((v) => (v === i ? null : i))}
            className="group relative min-h-[300px] overflow-hidden rounded-2xl border border-white/10 text-left transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:border-white/30 sm:min-h-[380px]"
            aria-expanded={isActive}
          >
            <Image
              src={lane.src}
              alt={lane.name}
              fill
              sizes="(max-width: 640px) 90vw, 45vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(5,5,5,.15) 0%, rgba(5,5,5,.55) 60%, rgba(5,5,5,.92) 100%)",
              }}
            />
            <div className="absolute left-[22px] top-5 font-display text-[15px] font-bold tracking-[0.1em] text-electric-white/55">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="absolute inset-x-[22px] bottom-[22px]">
              <div className="font-display text-2xl font-bold text-electric-white sm:text-[26px]">
                {lane.name}
              </div>
              <div
                className="overflow-hidden transition-all duration-300 ease-out"
                style={{
                  maxHeight: isActive ? "100px" : "0px",
                  opacity: isActive ? 1 : 0,
                }}
              >
                <p className="mt-2.5 font-body text-sm leading-relaxed text-electric-white/75">
                  {lane.blurb}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
