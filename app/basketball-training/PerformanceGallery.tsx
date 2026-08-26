"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "../components/media/Lightbox";

const IMAGES = [
  {
    src: "/images/basketball-photo-2.jpg",
    alt: "MØDE Performance training",
    gridRow: "1 / 3",
    rotate: "-1.2deg",
    boxShadow: "0 30px 60px -25px rgba(0,0,0,0.6)",
    accentBar: true,
  },
  {
    src: "/images/basketball-jersey.jpg",
    alt: "MØDE Performance jersey",
    aspect: true,
    rotate: "1.4deg",
    boxShadow: "0 20px 45px -20px rgba(0,0,0,0.55)",
  },
  {
    src: "/images/basketball-photo-1.jpg",
    alt: "MØDE Performance training",
    aspect: true,
    rotate: "-0.6deg",
    boxShadow: "0 20px 45px -20px rgba(0,0,0,0.55)",
  },
];

export default function PerformanceGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div
        className="grid w-full max-w-3xl gap-[18px]"
        style={{ gridTemplateColumns: "1.3fr 1fr", gridTemplateRows: "1fr 1fr" }}
      >
        {IMAGES.map((img, i) => (
          <button
            key={img.src + i}
            type="button"
            onClick={() => setOpenIndex(i)}
            className={`group relative overflow-hidden rounded-2xl border border-white/10 text-left transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-voltage-gold ${
              img.aspect ? "aspect-[4/3]" : ""
            }`}
            style={{
              gridRow: img.gridRow,
              transform: `rotate(${img.rotate})`,
              boxShadow: img.boxShadow,
            }}
            aria-label={`Enlarge ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={img.gridRow ? "(max-width: 640px) 55vw, 400px" : "(max-width: 640px) 45vw, 280px"}
              className="object-cover"
              style={{ filter: "saturate(.85) brightness(.92)" }}
            />
            {img.accentBar && (
              <div
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #f5a623, transparent)",
                }}
              />
            )}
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
          images={IMAGES.map(({ src, alt }) => ({ src, alt }))}
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}
