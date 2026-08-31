"use client";

import Image from "next/image";
import type { StorefrontProduct } from "../lib/shopify";
import { variantOptionValue } from "./marketplaceUtils";

/** Clickable color swatches for a product's "Color" option — each swatch
 * shows a small thumbnail of that variant's own assigned photo (or the
 * product's featured photo, if Mo hasn't assigned one yet), so picking a
 * color previews the actual item before adding it to the cart. Falls back
 * to the plain text dropdown (rendered by the caller) for any product whose
 * options don't include a color-like option. */
export default function ColorSwatches({
  product,
  optionName,
  variantIndex,
  onSelect,
  accent,
  size = "lg",
}: {
  product: StorefrontProduct;
  optionName: string;
  variantIndex: number;
  onSelect: (index: number) => void;
  accent: string;
  size?: "sm" | "lg";
}) {
  const dimension = size === "lg" ? 48 : 34;
  const selected = product.variants[variantIndex];
  const selectedLabel = selected ? variantOptionValue(selected, optionName) : "";

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {product.variants.map((variant, index) => {
          const label = variantOptionValue(variant, optionName);
          // Prefer the photo Mo explicitly assigned to this variant in
          // Shopify. If he hasn't done that yet, fall back to this color's
          // position in the photo gallery (works automatically as long as
          // photos were uploaded in the same order as the color variants —
          // the common case) instead of falling all the way back to one
          // shared photo for every color.
          const thumb = variant.image?.url ?? product.images[index]?.url ?? product.featuredImage?.url ?? null;
          const isSelected = index === variantIndex;
          const soldOut = !variant.availableForSale;

          return (
            <button
              key={variant.id}
              type="button"
              disabled={soldOut}
              onClick={() => onSelect(index)}
              title={soldOut ? `${label} — Sold out` : label}
              aria-label={soldOut ? `${label} — Sold out` : `Show ${label}`}
              aria-pressed={isSelected}
              className="relative shrink-0 overflow-hidden rounded-full border-2 bg-neutral-100 transition disabled:cursor-not-allowed"
              style={{
                width: dimension,
                height: dimension,
                borderColor: isSelected ? accent : "rgba(0,0,0,0.15)",
              }}
            >
              {thumb ? (
                <Image src={thumb} alt={label} fill sizes={`${dimension}px`} className="object-cover" />
              ) : (
                <span className="flex h-full w-full items-center justify-center font-body text-[8px] uppercase tracking-[0.05em] text-neutral-400">
                  {label.slice(0, 3)}
                </span>
              )}
              {soldOut && <span className="absolute inset-0 bg-white/70" />}
            </button>
          );
        })}
      </div>
      {selectedLabel && (
        <p className="mt-2 font-body text-[11px] tracking-[0.1em] text-neutral-500">
          {selectedLabel}
          {selected && !selected.availableForSale ? " — Sold out" : ""}
        </p>
      )}
    </div>
  );
}
