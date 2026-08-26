"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { StorefrontProduct, StoreKey } from "../lib/shopify";

// Historical filename (this used to be Senegal-only) — the component itself
// is now shared by both MØDE Marketplace tabs (Senegal + Collectives), with
// the accent color, copy, and which Shopify store to check out against all
// passed in as props.

type CartItem = {
  variantId: string;
  title: string;
  variantTitle: string;
  amount: string;
  currencyCode: string;
  quantity: number;
};

const money = (amount: string, currencyCode: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: currencyCode }).format(Number(amount));

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgba(hex: string, a: number) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

export default function MarketplaceStore({
  store,
  products,
  accent,
  tagline,
  fallbackDescription,
  emptyMessage,
}: {
  store: StoreKey;
  products: StorefrontProduct[];
  /** Hex accent color driving borders/buttons/glow for this store's tab. */
  accent: string;
  tagline: string;
  fallbackDescription: string;
  emptyMessage: string;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [detailProduct, setDetailProduct] = useState<StorefrontProduct | null>(null);

  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const total = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.amount) * item.quantity, 0),
    [cart],
  );
  const currency = cart[0]?.currencyCode ?? "USD";

  const addToCart = (product: StorefrontProduct, variantIndex: number) => {
    const variant = product.variants[variantIndex];
    if (!variant?.availableForSale) return;

    setCart((items) => {
      const existing = items.find((item) => item.variantId === variant.id);
      if (existing) {
        return items.map((item) =>
          item.variantId === variant.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...items,
        {
          variantId: variant.id,
          title: product.title,
          variantTitle: variant.title === "Default Title" ? "" : variant.title,
          amount: variant.price.amount,
          currencyCode: variant.price.currencyCode,
          quantity: 1,
        },
      ];
    });
    setError(null);
    setOpen(true);
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    setCart((items) =>
      quantity <= 0
        ? items.filter((item) => item.variantId !== variantId)
        : items.map((item) => (item.variantId === variantId ? { ...item, quantity } : item)),
    );
  };

  const checkout = async () => {
    setCheckingOut(true);
    setError(null);
    try {
      const response = await fetch("/api/shopify/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          store,
          lines: cart.map(({ variantId, quantity }) => ({ merchandiseId: variantId, quantity })),
        }),
      });
      const result = (await response.json()) as { checkoutUrl?: string; error?: string };
      if (!response.ok || !result.checkoutUrl) throw new Error(result.error);
      window.location.assign(result.checkoutUrl);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "Checkout could not start.");
      setCheckingOut(false);
    }
  };

  return (
    <>
      <div className="sticky top-[53px] z-30 border-y border-white/10 bg-void-black/90 px-4 py-3 backdrop-blur sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <p className="font-body text-[11px] tracking-[0.2em] text-electric-white/55">{tagline}</p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-full border px-4 py-2 font-body text-xs tracking-[0.16em] text-electric-white transition"
            style={{ borderColor: rgba(accent, 0.6) }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = accent;
              e.currentTarget.style.backgroundColor = rgba(accent, 0.15);
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = rgba(accent, 0.6);
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            CART {count ? `(${count})` : ""}
          </button>
        </div>
      </div>

      <section className="px-4 pb-20 pt-12 sm:px-8 sm:pt-16">
        {products.length ? (
          <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
                onViewDetails={() => setDetailProduct(product)}
                accent={accent}
              />
            ))}
          </div>
        ) : (
          <p
            className="mx-auto max-w-xl px-6 py-8 text-center font-body text-sm text-electric-white/70"
            style={{ border: `1px solid ${rgba(accent, 0.3)}`, background: rgba(accent, 0.1) }}
          >
            {emptyMessage}
          </p>
        )}
      </section>

      {open && (
        <aside className="fixed inset-0 z-50 flex justify-end bg-black/70" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <div className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0c0c0c] p-6 shadow-2xl">
            <div className="flex items-center justify-between"><h2 className="font-display text-2xl font-bold tracking-[0.12em]">YOUR CART</h2><button type="button" onClick={() => setOpen(false)} className="font-body text-xs tracking-[0.15em] text-electric-white/60 hover:text-electric-white">CLOSE</button></div>
            <div className="mt-7 flex flex-1 flex-col gap-4 overflow-y-auto">
              {!cart.length && <p className="font-body text-sm text-electric-white/55">Your cart is empty.</p>}
              {cart.map((item) => (
                <div key={item.variantId} className="border-b border-white/10 pb-4">
                  <div className="flex items-start justify-between gap-3"><div><p className="font-display text-lg font-semibold tracking-wide">{item.title}</p>{item.variantTitle && <p className="font-body text-xs text-electric-white/50">{item.variantTitle}</p>}</div><p className="font-body text-sm">{money(item.amount, item.currencyCode)}</p></div>
                  <div className="mt-3 flex items-center gap-3"><button type="button" onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="h-7 w-7 border border-white/20">−</button><span className="font-body text-sm">{item.quantity}</span><button type="button" onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="h-7 w-7 border border-white/20">+</button></div>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-5">
              <div className="mb-4 flex justify-between font-display text-xl tracking-wide"><span>SUBTOTAL</span><span>{money(String(total), currency)}</span></div>
              {error && <p className="mb-3 font-body text-xs text-[#ff8d85]">{error}</p>}
              <button
                type="button"
                disabled={!cart.length || checkingOut}
                onClick={checkout}
                className="w-full px-5 py-4 font-body text-xs font-semibold tracking-[0.18em] text-white transition disabled:cursor-not-allowed disabled:opacity-40"
                style={{ backgroundColor: accent }}
              >
                {checkingOut ? "OPENING CHECKOUT..." : "SECURE CHECKOUT"}
              </button>
              <p className="mt-3 text-center font-body text-[10px] tracking-wide text-electric-white/40">PAYMENT, SHIPPING, AND TAXES ARE CONFIRMED AT SHOPIFY CHECKOUT.</p>
            </div>
          </div>
        </aside>
      )}

      {detailProduct && (
        <ProductDetailModal
          product={detailProduct}
          accent={accent}
          fallbackDescription={fallbackDescription}
          onAdd={addToCart}
          onClose={() => setDetailProduct(null)}
        />
      )}
    </>
  );
}

function ProductCard({
  product,
  onAdd,
  onViewDetails,
  accent,
}: {
  product: StorefrontProduct;
  onAdd: (product: StorefrontProduct, variantIndex: number) => void;
  onViewDetails: () => void;
  accent: string;
}) {
  const [variantIndex, setVariantIndex] = useState(0);
  const variant = product.variants[variantIndex];
  if (!variant) return null;

  return (
    <article className="group overflow-hidden border border-white/10 bg-white/[0.025]">
      <button
        type="button"
        onClick={onViewDetails}
        className="relative block aspect-square w-full overflow-hidden bg-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        aria-label={`View details for ${product.title}`}
      >
        {product.featuredImage ? (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-xl tracking-[0.15em] text-electric-white/25">MØDE</div>
        )}
        {product.images.length > 1 && (
          <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2.5 py-1 font-body text-[10px] tracking-[0.1em] text-electric-white/85">
            {product.images.length} PHOTOS
          </span>
        )}
      </button>
      <div className="p-5">
        <button type="button" onClick={onViewDetails} className="text-left focus:outline-none">
          <p className="font-display text-xl font-bold tracking-[0.08em] transition-colors group-hover:text-white">{product.title}</p>
        </button>
        <p className="mt-4 font-body text-sm font-semibold" style={{ color: accent }}>{money(variant.price.amount, variant.price.currencyCode)}</p>
        {product.variants.length > 1 && (
          <label className="mt-4 block font-body text-[10px] tracking-[0.15em] text-electric-white/50">
            SELECT OPTION
            <select value={variantIndex} onChange={(event) => setVariantIndex(Number(event.target.value))} className="mt-2 block w-full border border-white/20 bg-[#111] px-3 py-2 font-body text-sm text-electric-white">
              {product.variants.map((item, index) => <option key={item.id} value={index} disabled={!item.availableForSale}>{item.title}{!item.availableForSale ? " — Sold out" : ""}</option>)}
            </select>
          </label>
        )}
        <button
          type="button"
          disabled={!variant.availableForSale}
          onClick={() => onAdd(product, variantIndex)}
          className="mt-5 w-full px-4 py-3 font-body text-xs font-semibold tracking-[0.16em] transition disabled:cursor-not-allowed disabled:border-white/10 disabled:text-electric-white/30"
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
        <button type="button" onClick={onViewDetails} className="mt-3 w-full font-body text-[11px] tracking-[0.15em] text-electric-white/45 underline-offset-4 hover:text-electric-white/75 hover:underline">
          VIEW DETAILS
        </button>
      </div>
    </article>
  );
}

/** Full product detail modal — opened from a product card. Shows every
 * photo Shopify has for the product (not just the featured image) with
 * prev/next paging, and keeps the description collapsed behind a "Read
 * more" toggle so long copy doesn't dominate the view on open. */
function ProductDetailModal({
  product,
  accent,
  fallbackDescription,
  onAdd,
  onClose,
}: {
  product: StorefrontProduct;
  accent: string;
  fallbackDescription: string;
  onAdd: (product: StorefrontProduct, variantIndex: number) => void;
  onClose: () => void;
}) {
  const images = product.images.length
    ? product.images
    : product.featuredImage
      ? [product.featuredImage]
      : [];
  const [imageIndex, setImageIndex] = useState(0);
  const [variantIndex, setVariantIndex] = useState(0);
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const variant = product.variants[variantIndex];
  const hasMultipleImages = images.length > 1;
  const description = product.description || fallbackDescription;
  const isLongDescription = description.length > 220;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && hasMultipleImages) setImageIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft" && hasMultipleImages) setImageIndex((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, hasMultipleImages, images.length]);

  const currentImage = images[imageIndex];

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/85 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="fixed right-4 top-4 z-[1001] flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-2xl leading-none text-electric-white transition-colors hover:border-white/30 hover:bg-black/80 sm:right-6 sm:top-6"
        aria-label="Close"
      >
        ✕
      </button>

      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-white/10 bg-[#0c0c0c] sm:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-square w-full shrink-0 bg-[#171717] sm:aspect-auto sm:h-auto sm:w-1/2">
          {currentImage ? (
            <Image src={currentImage.url} alt={currentImage.altText ?? product.title} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center font-display text-xl tracking-[0.15em] text-electric-white/25">MØDE</div>
          )}
          {hasMultipleImages && (
            <>
              <button
                type="button"
                onClick={() => setImageIndex((i) => (i - 1 + images.length) % images.length)}
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-lg leading-none text-electric-white hover:border-white/30 hover:bg-black/80"
                aria-label="Previous photo"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => setImageIndex((i) => (i + 1) % images.length)}
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-lg leading-none text-electric-white hover:border-white/30 hover:bg-black/80"
                aria-label="Next photo"
              >
                ›
              </button>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-2.5 py-1 font-body text-[10px] tracking-[0.1em] text-electric-white/85">
                {imageIndex + 1} / {images.length}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto p-6 sm:p-8">
          <p className="font-display text-2xl font-bold tracking-[0.06em]">{product.title}</p>
          {variant && (
            <p className="mt-2 font-body text-base font-semibold" style={{ color: accent }}>{money(variant.price.amount, variant.price.currencyCode)}</p>
          )}

          <div className="mt-5 font-body text-sm leading-relaxed text-electric-white/65">
            <p className={descriptionOpen ? "" : "line-clamp-3"}>{description}</p>
            {isLongDescription && (
              <button
                type="button"
                onClick={() => setDescriptionOpen((v) => !v)}
                className="mt-2 font-body text-xs tracking-[0.1em] underline-offset-4 hover:underline"
                style={{ color: accent }}
              >
                {descriptionOpen ? "SHOW LESS" : "SEE FULL DETAILS"}
              </button>
            )}
          </div>

          {product.variants.length > 1 && variant && (
            <label className="mt-6 block font-body text-[10px] tracking-[0.15em] text-electric-white/50">
              SELECT OPTION
              <select value={variantIndex} onChange={(event) => setVariantIndex(Number(event.target.value))} className="mt-2 block w-full border border-white/20 bg-[#111] px-3 py-2 font-body text-sm text-electric-white">
                {product.variants.map((item, index) => <option key={item.id} value={index} disabled={!item.availableForSale}>{item.title}{!item.availableForSale ? " — Sold out" : ""}</option>)}
              </select>
            </label>
          )}

          {variant && (
            <button
              type="button"
              disabled={!variant.availableForSale}
              onClick={() => {
                onAdd(product, variantIndex);
                onClose();
              }}
              className="mt-6 w-full px-4 py-3 font-body text-xs font-semibold tracking-[0.16em] transition disabled:cursor-not-allowed disabled:border-white/10 disabled:text-electric-white/30"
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
        </div>
      </div>
    </div>
  );
}
