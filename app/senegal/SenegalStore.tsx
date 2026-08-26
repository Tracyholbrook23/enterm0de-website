"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { StorefrontProduct, StoreKey } from "../lib/shopify";
import { groupByCategory } from "./categorize";
import { money, rgba } from "./marketplaceUtils";
import { useCart } from "./CartContext";
import { CartButton } from "./CartDrawer";

// Historical filename (this used to be Senegal-only) — the component itself
// is now shared by both MØDE Marketplace tabs (Senegal + Collectives), with
// the accent color, copy, and which Shopify store to check out against all
// passed in as props. Clicking a product now goes to a real page
// (/senegal/product/[handle]) instead of opening a modal, and products are
// grouped into named category sections instead of one flat grid.

export default function MarketplaceStore({
  store,
  products,
  accent,
  tagline,
  emptyMessage,
}: {
  store: StoreKey;
  products: StorefrontProduct[];
  /** Hex accent color driving borders/buttons/glow for this store's tab. */
  accent: string;
  tagline: string;
  emptyMessage: string;
}) {
  const { setActiveStore, addItem } = useCart();
  const [query, setQuery] = useState("");

  // The cart drawer/button read activeStore from context — this tells them
  // which store's cart to act on whenever this tab's grid is the one mounted.
  useEffect(() => {
    setActiveStore(store);
  }, [store, setActiveStore]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (product) =>
        product.title.toLowerCase().includes(q) || product.description.toLowerCase().includes(q),
    );
  }, [products, query]);

  const groups = useMemo(() => groupByCategory(filteredProducts), [filteredProducts]);

  const addToCart = (product: StorefrontProduct, variantIndex: number) => {
    const variant = product.variants[variantIndex];
    if (!variant?.availableForSale) return;
    addItem({
      store,
      variantId: variant.id,
      title: product.title,
      variantTitle: variant.title === "Default Title" ? "" : variant.title,
      amount: variant.price.amount,
      currencyCode: variant.price.currencyCode,
    });
  };

  return (
    <>
      <div className="sticky top-[53px] z-30 border-y border-white/10 bg-void-black/90 px-4 py-3 backdrop-blur sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <p className="font-body text-[11px] tracking-[0.2em] text-electric-white/55">{tagline}</p>
          <div className="flex flex-1 items-center justify-end gap-3 sm:flex-none">
            {products.length > 1 && (
              <div className="relative w-full max-w-[220px] sm:max-w-[260px]">
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products…"
                  aria-label="Search products"
                  className="w-full rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-body text-xs text-electric-white placeholder:text-electric-white/35 focus:outline-none"
                  style={{ borderColor: query ? rgba(accent, 0.6) : undefined }}
                />
              </div>
            )}
            <CartButton />
          </div>
        </div>
      </div>

      <section className="px-4 pb-20 pt-12 sm:px-8 sm:pt-16">
        {groups.length ? (
          <div className="mx-auto max-w-6xl space-y-16">
            {groups.map((group) => (
              <div key={group.label}>
                <div className="mb-6 flex items-center gap-4">
                  <h3 className="font-display text-lg font-bold tracking-[0.14em] sm:text-xl">{group.label}</h3>
                  <div className="h-px flex-1" style={{ background: rgba(accent, 0.25) }} />
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.products.map((product) => (
                    <ProductCard key={product.id} store={store} product={product} onAdd={addToCart} accent={accent} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p
            className="mx-auto max-w-xl px-6 py-8 text-center font-body text-sm text-electric-white/70"
            style={{ border: `1px solid ${rgba(accent, 0.3)}`, background: rgba(accent, 0.1) }}
          >
            {products.length ? "No products match your search." : emptyMessage}
          </p>
        )}
      </section>
    </>
  );
}

function ProductCard({
  store,
  product,
  onAdd,
  accent,
}: {
  store: StoreKey;
  product: StorefrontProduct;
  onAdd: (product: StorefrontProduct, variantIndex: number) => void;
  accent: string;
}) {
  const [variantIndex, setVariantIndex] = useState(0);
  const variant = product.variants[variantIndex];
  if (!variant) return null;

  const href = `/senegal/product/${product.handle}?store=${store}`;
  const compareAt = variant.compareAtPrice;
  const isOnSale = compareAt && Number(compareAt.amount) > Number(variant.price.amount);

  return (
    <article className="group overflow-hidden border border-white/10 bg-white/[0.025]">
      <Link
        href={href}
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
      </Link>
      <div className="p-5">
        <Link href={href} className="text-left focus:outline-none">
          <p className="font-display text-xl font-bold tracking-[0.08em] transition-colors group-hover:text-white">{product.title}</p>
        </Link>
        {variant.sku && <p className="mt-1 font-body text-[10px] tracking-[0.12em] text-electric-white/35">SKU {variant.sku}</p>}
        <p className="mt-4 flex items-baseline gap-2 font-body text-sm font-semibold" style={{ color: accent }}>
          {money(variant.price.amount, variant.price.currencyCode)}
          {isOnSale && compareAt && (
            <span className="font-body text-xs font-normal text-electric-white/40 line-through">
              {money(compareAt.amount, compareAt.currencyCode)}
            </span>
          )}
        </p>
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
        <Link href={href} className="mt-3 block w-full text-center font-body text-[11px] tracking-[0.15em] text-electric-white/45 underline-offset-4 hover:text-electric-white/75 hover:underline">
          VIEW DETAILS
        </Link>
      </div>
    </article>
  );
}
