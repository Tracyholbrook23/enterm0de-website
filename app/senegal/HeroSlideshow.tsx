"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type HeroImage = { url: string; alt: string };

/** Background for the /senegal hero — crossfades through actual product
 * photos instead of one static skyline shot. Falls back gracefully to a
 * single static image (no rotation, no timer) when only one is available. */
export default function HeroSlideshow({ images }: { images: HeroImage[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [images.length]);

  if (!images.length) return null;

  return (
    <div className="absolute inset-0 -z-10">
      {images.map((image, i) => (
        <Image
          key={image.url}
          src={image.url}
          alt={image.alt}
          fill
          priority={i === 0}
          sizes="100vw"
          className="object-cover transition-opacity duration-1000 ease-in-out"
          style={{ opacity: i === index ? 1 : 0 }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,8,7,.45) 0%, rgba(10,8,7,.2) 40%, rgba(10,8,7,.5) 100%), linear-gradient(90deg, rgba(10,8,7,.62) 0%, rgba(10,8,7,.12) 55%)",
        }}
      />
    </div>
  );
}
