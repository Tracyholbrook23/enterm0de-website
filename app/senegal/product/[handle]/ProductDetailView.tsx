"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { StorefrontProduct, StoreKey } from "../../../lib/shopify";
import { money, textAccent, fillTextColor, findColorOption } from "../../marketplaceUtils";
import { useCart } from "../../CartContext";
import ColorSwatches from "../../ColorSwatches";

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
  // Filter out any image node Shopify returned without a real url (e.g. a
  // photo still propagating right after upload/edit) so the gallery never
  // tries to render a broken slot — see the matching guard in SenegalStore.
  const rawImages = product.images.length
    ? product.images
    : product.featuredImage
      ? [product.featuredImage]
      : [];
  const images = rawImages.filter((img) => !!img?.url);
  const colorOption = findColorOption(product.options);
  const [imageIndex, setImageIndex] = useState(0);
  const [variantIndex, setVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Picking a variant (via the color swatches, or the plain dropdown for
  // non-color options) also jumps the main photo to that variant's own
  // assigned image, when Mo has set one — so choosing "Orange" actually
  // shows the orange one instead of leaving whatever photo was up before.
  const selectVariant = (index: number) => {
    setVariantIndex(index);
    const nextVariant = product.variants[index];
    if (nextVariant?.image) {
      const matchIndex = images.findIndex((img) => img.url === nextVariant.image!.url);
      if (matchIndex >= 0) {
        setImageIndex(matchIndex);
        return;
      }
    }
    // No dedicated variant image yet (Mo hasn't assigned one to this variant
    // in Shopify) — fall back to matching this color's position in the
    // variant list to the same position in the photo gallery. Works
    // automatically as long as photos were uploaded in the same order as
    // the color variants, and beats leaving the same photo up for every
    // color.
    if (index < images.length) setImageIndex(index);
  };
  // Shopify can return an image record whose url 404s (deleted asset, failed
  // upload, etc). Track failed urls here so a broken photo falls back to the
  // MØDE placeholder instead of the browser's default broken-image icon.
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const markImageFailed = (url: string) => {
    setFailedImages((prev) => (prev.has(url) ? prev : new Set(prev).add(url)));
  };

  useEffect(() => {
    setActiveStore(store);
  }, [store, setActiveStore]);

  const variant = product.variants[variantIndex];
  const currentImage = images[imageIndex];
  const compareAt = variant?.compareAtPrice;
  const isOnSale = compareAt && variant && Number(compareAt.amount) > Number(variant.price.amount);
  const priceColor = textAccent(accent);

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
                  className="relative aspect-square w-full overflow-hidden border bg-neutral-100 transition"
                  style={{ borderColor: index === imageIndex ? accent : "rgba(0,0,0,0.12)" }}
                  aria-label={`Show photo ${index + 1} of ${images.length}`}
                  aria-current={index === imageIndex}
                >
                  {failedImages.has(image.url) ? (
                    <div className="flex h-full items-center justify-center font-display text-[9px] tracking-[0.1em] text-neutral-300">MØDE</div>
                  ) : (
                    <Image
                      src={image.url}
                      alt={image.altText ?? product.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                      onError={() => markImageFailed(image.url)}
                    />
                  )}
                </button>
              ))}
            </div>
          )}

          <div className="relative aspect-square flex-1 overflow-hidden border border-neutral-200 bg-neutral-100">
            {currentImage && !failedImages.has(currentImage.url) ? (
              <Image
                src={currentImage.url}
                alt={currentImage.altText ?? product.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                onError={() => markImageFailed(currentImage.url)}
              />
            ) : (
              <div className="flex h-full items-center justify-center font-display text-2xl tracking-[0.15em] text-neutral-300">MØDE</div>
            )}
          </div>
        </div>

        <div>
          <p className="font-display text-3xl font-bold tracking-[0.05em] text-neutral-900 sm:text-4xl">{product.title}</p>
          {variant?.sku && <p className="mt-2 font-body text-xs tracking-[0.14em] text-neutral-400">SKU {variant.sku}</p>}

          {variant && (
            <p className="mt-5 flex items-baseline gap-3 font-body text-2xl font-semibold" style={{ color: priceColor }}>
              {money(variant.price.amount, variant.price.currencyCode)}
              {isOnSale && compareAt && (
                <span className="font-body text-base font-normal text-neutral-400 line-through">
                  {money(compareAt.amount, compareAt.currencyCode)}
                </span>
              )}
            </p>
          )}

          {product.description && (
            <p className="mt-6 whitespace-pre-line font-body text-sm leading-relaxed text-neutral-600">{product.description}</p>
          )}

          {product.variants.length > 1 && (
            colorOption ? (
              <div className="mt-8">
                <p className="font-body text-[11px] tracking-[0.15em] text-neutral-500">
                  {colorOption.name.toUpperCase()}
                </p>
                <div className="mt-3">
                  <ColorSwatches
                    product={product}
                    optionName={colorOption.name}
                    variantIndex={variantIndex}
                    onSelect={selectVariant}
                    accent={accent}
                    size="lg"
                  />
                </div>
              </div>
            ) : (
              <label className="mt-8 block font-body text-[11px] tracking-[0.15em] text-neutral-500">
                SELECT OPTION
                <select
                  value={variantIndex}
                  onChange={(event) => selectVariant(Number(event.target.value))}
                  className="mt-2 block w-full border border-neutral-300 bg-white px-3 py-3 font-body text-sm text-neutral-900"
                >
                  {product.variants.map((item, index) => (
                    <option key={item.id} value={index} disabled={!item.availableForSale}>
                      {item.title}
                      {!item.availableForSale ? " — Sold out" : ""}
                    </option>
                  ))}
                </select>
              </label>
            )
          )}

          <div className="mt-8 flex items-center gap-4">
            <span className="font-body text-[11px] tracking-[0.15em] text-neutral-500">QTY</span>
            <div className="flex items-center border border-neutral-300">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-11 w-11 items-center justify-center font-body text-lg text-neutral-600 hover:text-neutral-900"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="flex h-11 w-12 items-center justify-center font-body text-sm">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                className="flex h-11 w-11 items-center justify-center font-body text-lg text-neutral-600 hover:text-neutral-900"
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
              className="mt-6 w-full px-5 py-4 font-body text-xs font-semibold tracking-[0.18em] transition disabled:cursor-not-allowed disabled:border-neutral-200 disabled:text-neutral-300"
              style={
                variant.availableForSale
                  ? { border: `1px solid ${accent}b3`, color: priceColor }
                  : { border: "1px solid rgba(0,0,0,0.1)" }
              }
              onMouseEnter={(e) => {
                if (!variant.availableForSale) return;
                e.currentTarget.style.backgroundColor = accent;
                e.currentTarget.style.color = fillTextColor(accent);
              }}
              onMouseLeave={(e) => {
                if (!variant.availableForSale) return;
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = priceColor;
              }}
            >
              {variant.availableForSale ? "ADD TO CART" : "SOLD OUT"}
            </button>
          )}

          <Link href="/senegal" className="mt-8 inline-block font-body text-xs tracking-[0.14em] text-neutral-500 hover:text-neutral-800">
            ← BACK TO MARKETPLACE
          </Link>
        </div>
      </div>
    </section>
  );
}
