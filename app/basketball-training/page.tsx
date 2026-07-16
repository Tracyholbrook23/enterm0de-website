import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MØDE Performance — The Performance Realm",
  description:
    "Basketball training and performance coaching from Mo Niang. Coming soon.",
};

const PREVIEW_IMAGES = [
  { src: "/images/basketball-photo-1.jpg", alt: "MØDE Performance training" },
  { src: "/images/basketball-photo-2.jpg", alt: "MØDE Performance training" },
  { src: "/images/basketball-jersey.jpg", alt: "MØDE Performance jersey" },
];

export default function BasketballTrainingPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center justify-center gap-8 bg-void-black px-4 py-16 text-center sm:px-12">
      <span className="rounded-full border border-white/15 px-3 py-1 font-body text-[10px] font-medium tracking-[0.2em] text-electric-white/50">
        ACTIVATING SOON
      </span>

      <h1 className="font-display text-3xl font-bold tracking-[0.1em] text-electric-white sm:text-5xl">
        MØDE PERFORMANCE
      </h1>
      <p className="font-display text-xs font-semibold tracking-[0.3em] text-[#f5a623] sm:text-sm">
        TRAIN. PERFORM. DOMINATE.
      </p>
      <p className="max-w-lg font-body text-sm text-electric-white/70 sm:text-base">
        Basketball training and athletic performance — skills and drills,
        athlete development, performance mindset, and camps &amp; clinics.
        Built different. Trained different. Performed different.
      </p>

      <div className="grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {PREVIEW_IMAGES.map((img) => (
          <div
            key={img.src}
            className="relative aspect-square overflow-hidden rounded-xl border border-white/10"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 45vw, 300px"
              className="object-cover saturate-[0.85] brightness-90"
            />
          </div>
        ))}
      </div>

      <p className="max-w-md font-body text-xs tracking-wide text-electric-white/50">
        The full MØDE Performance realm — programs, pricing, and booking —
        is launching soon.
      </p>

      <Link
        href="/"
        className="font-body text-sm tracking-[0.2em] text-voltage-gold hover:text-electric-yellow"
      >
        ← BACK TO THE REALM
      </Link>
    </div>
  );
}
