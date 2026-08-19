"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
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
                accent={accent}
                fallbackDescription={fallbackDescription}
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
    </>
  );
}

function ProductCard({
  product,
  onAdd,
  accent,
  fallbackDescription,
}: {
  product: StorefrontProduct;
  onAdd: (product: StorefrontProduct, variantIndex: number) => void;
  accent: string;
  fallbackDescription: string;
}) {
  const [variantIndex, setVariantIndex] = useState(0);
  const variant = product.variants[variantIndex];
  if (!variant) return null;

  return (
    <article className="group overflow-hidden border border-white/10 bg-white/[0.025]">
      <div className="relative aspect-square overflow-hidden bg-[#171717]">{product.featuredImage ? <Image src={product.featuredImage.url} alt={product.featuredImage.altText ?? product.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center font-display text-xl tracking-[0.15em] text-electric-white/25">MØDE</div>}</div>
      <div className="p-5">
        <p className="font-display text-xl font-bold tracking-[0.08em]">{product.title}</p>
        <p className="mt-2 min-h-10 font-body text-sm leading-relaxed text-electric-white/60">{product.description || fallbackDescription}</p>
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
      </div>
    </article>
  );
}
