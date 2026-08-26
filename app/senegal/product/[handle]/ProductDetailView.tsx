"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { StorefrontProduct, StoreKey } from "../../../lib/shopify";
import { money } from "../../marketplaceUtils";
import { useCart } from "../../CartContext";

/** Dedicated page for one product — thumbnail rail + main image on one
 * side, full (unclamped) details, variant picker, and a quantity stepper on
 * the other. Superseded the old click-to-open modal so each product gets
 * its own shareable URL. */
export default function ProductDetailView({
  product,
  store,
  accent,
}: {
  product: StorefrontProduct;
  store: StoreKey;
  accent: string;
}) {
  const { setActiveStore, addItem, open } = useCart();
  const images = product.images.length ? product.images : product.featuredImage ? [product.featuredImage] : [];
  const [imageIndex, setImageIndex] = useState(0);
  const [variantIndex, setVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveStore(store);
  }, [store, setActiveStore]);

  const variant = product.variants[variantIndex];
  const currentImage = images[imageIndex];
  const compareAt = variant?.compareAtPrice;
  const isOnSale = compareAt && variant && Number(compareAt.amount) > Number(variant.price.amount);

  const addToCart = () => {
    if (!variant?.availableForSale) return;
    for (let i = 0; i < quantity; i += 1) {
      addItem({
        store,
        variantId: variant.id,
        title: product.title,
        variantTitle: variant.title === "Default Title" ? "" : variant.title,
        amount: variant.price.amount,
        currencyCode: variant.price.currencyCode,
      });
    }
    open();
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex gap-4">
          {images.length > 1 && (
            <div className="flex w-16 shrink-0 flex-col gap-3 sm:w-20">
              {images.map((image, index) => (
                <button
                  key={image.url + index}
                  type="button"
                  onClick={() => setImageIndex(index)}
                  className="relative aspect-square w-full overflow-hidden border bg-[#171717] transition"
                  style={{ borderColor: index === imageIndex ? accent : "rgba(255,255,255,0.12)" }}
                  aria-label={`Show photo ${index + 1} of ${images.length}`}
                  aria-current={index === imageIndex}
                >
                  <Image src={image.url} alt={image.altText ?? product.title} fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="relative aspect-square flex-1 overflow-hidden border border-white/10 bg-[#171717]">
            {currentImage ? (
              <Image
                src={currentImage.url}
                alt={currentImage.altText ?? product.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center font-display text-2xl tracking-[0.15em] text-electric-white/25">MØDE</div>
            )}
          </div>
        </div>

        <div>
          <p className="font-display text-3xl font-bold tracking-[0.05em] sm:text-4xl">{product.title}</p>
          {variant?.sku && <p className="mt-2 font-body text-xs tracking-[0.14em] text-electric-white/40">SKU {variant.sku}</p>}

          {variant && (
            <p className="mt-5 flex items-baseline gap-3 font-body text-2xl font-semibold" style={{ color: accent }}>
              {money(variant.price.amount, variant.price.currencyCode)}
              {isOnSale && compareAt && (
                <span className="font-body text-base font-normal text-electric-white/40 line-through">
                  {money(compareAt.amount, compareAt.currencyCode)}
                </span>
              )}
            </p>
          )}

          {product.description && (
            <p className="mt-6 whitespace-pre-line font-body text-sm leading-relaxed text-electric-white/65">{product.description}</p>
          )}

          {product.variants.length > 1 && (
            <label className="mt-8 block font-body text-[11px] tracking-[0.15em] text-electric-white/50">
              SELECT OPTION
              <select
                value={variantIndex}
                onChange={(event) => setVariantIndex(Number(event.target.value))}
                className="mt-2 block w-full border border-white/20 bg-[#111] px-3 py-3 font-body text-sm text-electric-white"
              >
                {product.variants.map((item, index) => (
                  <option key={item.id} value={index} disabled={!item.availableForSale}>
                    {item.title}
                    {!item.availableForSale ? " — Sold out" : ""}
                  </option>
                ))}
              </select>
            </label>
          )}

          <div className="mt-8 flex items-center gap-4">
            <span className="font-body text-[11px] tracking-[0.15em] text-electric-white/50">QTY</span>
            <div className="flex items-center border border-white/20">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-11 w-11 items-center justify-center font-body text-lg text-electric-white/80 hover:text-white"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="flex h-11 w-12 items-center justify-center font-body text-sm">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                className="flex h-11 w-11 items-center justify-center font-body text-lg text-electric-white/80 hover:text-white"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {variant && (
            <button
              type="button"
              disabled={!variant.availableForSale}
              onClick={addToCart}
              className="mt-6 w-full px-5 py-4 font-body text-xs font-semibold tracking-[0.18em] transition disabled:cursor-not-allowed disabled:border-white/10 disabled:text-electric-white/30"
              style={
                variant.availableForSale
                  ? { border: `1px solid ${accent}b3`, color: accent }
                  : { border: "1px solid rgba(255,255,255,0.1)" }
              }
              onMouseEnter={(e) => {
                if (!variant.availableForSale) return;
                e.currentTarget.style.backgroundColor = accent;
                e.currentTarget.style.color = "#050505";
              }}
              onMouseLeave={(e) => {
                if (!variant.availableForSale) return;
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = accent;
              }}
            >
              {variant.availableForSale ? "ADD TO CART" : "SOLD OUT"}
            </button>
          )}

          <Link href="/senegal" className="mt-8 inline-block font-body text-xs tracking-[0.14em] text-electric-white/45 hover:text-electric-white/75">
            ← BACK TO MARKETPLACE
          </Link>
        </div>
      </div>
    </section>
  );
}
