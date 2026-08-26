"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

type LightboxImage = { src: string; alt: string };

/** Full-screen image lightbox rendered via a portal straight into
 * document.body. This matters because `position: fixed` is relative to
 * the nearest ancestor with a `transform` (our Reveal wrapper always
 * sets one), not the viewport — without the portal the lightbox ends up
 * confined to that small ancestor box instead of covering the screen.
 *
 * Accepts a list of images so callers with a full product gallery (or a
 * photo gallery like SenegalGallery) can page through them; pass a
 * single-item array for the old one-image behavior. */
export default function Lightbox({
  images,
  startIndex = 0,
  onClose,
}: {
  images: LightboxImage[];
  startIndex?: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const hasMultiple = images.length > 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && hasMultiple) setIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft" && hasMultiple) setIndex((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, hasMultiple, images.length]);

  const current = images[index];
  if (!current) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90 p-6"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="fixed right-5 top-5 z-[1001] flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-2xl leading-none text-electric-white transition-colors hover:border-white/30 hover:bg-black/80"
        aria-label="Close"
      >
        ✕
      </button>

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((i) => (i - 1 + images.length) % images.length);
            }}
            className="fixed left-3 top-1/2 z-[1001] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-xl leading-none text-electric-white transition-colors hover:border-white/30 hover:bg-black/80 sm:left-5"
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((i) => (i + 1) % images.length);
            }}
            className="fixed right-3 top-1/2 z-[1001] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-xl leading-none text-electric-white transition-colors hover:border-white/30 hover:bg-black/80 sm:right-5"
            aria-label="Next image"
          >
            ›
          </button>
        </>
      )}

      <div
        className="relative h-full max-h-[85vh] w-full max-w-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" />
      </div>

      {hasMultiple && (
        <div
          className="fixed bottom-5 left-1/2 z-[1001] -translate-x-1/2 font-body text-xs tracking-[0.15em] text-electric-white/70"
          onClick={(e) => e.stopPropagation()}
        >
          {index + 1} / {images.length}
        </div>
      )}
    </div>,
    document.body,
  );
}
