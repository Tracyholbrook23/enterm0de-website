"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "../components/media/Lightbox";

const IMAGES = [
  {
    src: "/images/senegal/IMG_1519.jpeg",
    alt: "Monument de la Renaissance Africaine, Dakar",
    caption: "Dakar",
  },
  {
    src: "/images/senegal/IMG_2122.jpeg",
    alt: "Street style in Dakar",
    caption: "Street style",
  },
  {
    src: "/images/senegal/IMG_1270.jpg",
    alt: "Traditional garments",
    caption: "Traditional clothing",
  },
  {
    src: "/images/senegal/IMG_2446.JPG",
    alt: "Boutique piece on display",
    caption: "Boutique pieces",
  },
  {
    src: "/images/senegal/IMG_2443.JPG",
    alt: "Rack of printed dresses",
    caption: "Curated fabrics",
  },
  {
    src: "/images/senegal/b88c0ba3-b6bf-4cd4-ac88-a551ccc15d73.JPG",
    alt: "Family in traditional attire",
    caption: "Community",
  },
  {
    src: "/images/senegal/IMG_1274.jpg",
    alt: "Bridal henna detail",
    caption: "Wedding collection",
  },
  {
    src: "/images/senegal/IMG_1559.jpeg",
    alt: "Dakar skyline",
    caption: "Dakar skyline",
  },
];

export default function SenegalGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {IMAGES.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6483c]"
            aria-label={`Enlarge ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
            <span className="absolute bottom-2 left-2.5 font-body text-[10px] tracking-[0.15em] text-electric-white/85">
              {img.caption}
            </span>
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
