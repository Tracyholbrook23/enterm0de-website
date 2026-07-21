"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

/** Full-screen image lightbox rendered via a portal straight into
 * document.body. This matters because `position: fixed` is relative to
 * the nearest ancestor with a `transform` (our Reveal wrapper always
 * sets one), not the viewport — without the portal the lightbox ends up
 * confined to that small ancestor box instead of covering the screen. */
export default function Lightbox({
  src,
  alt,
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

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
      <div
        className="relative h-full max-h-[85vh] w-full max-w-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image src={src} alt={alt} fill sizes="90vw" className="object-contain" />
      </div>
    </div>,
    document.body,
  );
}
