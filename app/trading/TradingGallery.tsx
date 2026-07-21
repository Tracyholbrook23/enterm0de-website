"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "../components/media/Lightbox";

const IMAGES = [
  {
    src: "/images/trading-chart-1.jpg",
    alt: "MØDE Trading chart",
    rotate: "-1deg",
  },
  {
    src: "/images/mo-trading-desk.jpg",
    alt: "Mo at his trading desk",
    rotate: "0.8deg",
  },
  {
    src: "/images/trading-chart-2.jpg",
    alt: "MØDE Trading chart",
    rotate: "1.3deg",
  },
];

export default function TradingGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid w-full max-w-3xl grid-cols-2 gap-[18px] sm:grid-cols-3">
        {IMAGES.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className={`group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-voltage-gold ${
              i === IMAGES.length - 1 ? "col-span-2 sm:col-span-1" : ""
            }`}
            style={{
              transform: `rotate(${img.rotate})`,
              boxShadow: "0 30px 55px -25px rgba(0,0,0,0.6)",
            }}
            aria-label={`Enlarge ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 45vw, 280px"
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/30 group-hover:opacity-100">
              <span className="font-body text-[11px] tracking-[0.25em] text-electric-white">
                ENLARGE
              </span>
            </div>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          src={IMAGES[openIndex].src}
          alt={IMAGES[openIndex].alt}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}
