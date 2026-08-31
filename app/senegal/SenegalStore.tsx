"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { StorefrontProduct, StoreKey } from "../lib/shopify";
import { groupByCategory } from "./categorize";
import { money, rgba, textAccent, fillTextColor, findColorOption } from "./marketplaceUtils";
import { useCart } from "./CartContext";
import { CartButton } from "./CartDrawer";
import ColorSwatches from "./ColorSwatches";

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
      <div className="sticky top-[53px] z-30 border-y border-neutral-200 bg-white/90 px-4 py-3 backdrop-blur sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <p className="font-body text-[11px] tracking-[0.2em] text-neutral-500">{tagline}</p>
          <div className="flex flex-1 items-center justify-end gap-3 sm:flex-none">
            {products.length > 1 && (
              <div className="relative w-full max-w-[230px] sm:max-w-[280px]">
                <svg
                  aria-hidden
                  viewBox="0 0 20 20"
                  fill="none"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-700"
                >
                  <circle cx="9" cy="9" r="6.25" stroke="currentColor" strokeWidth="2" />
                  <path d="M17 17L13.6 13.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products"
                  aria-label="Search products"
                  className="w-full rounded-full border-2 bg-white py-2.5 pl-10 pr-4 font-body text-xs font-bold text-neutral-900 placeholder:font-medium placeholder:text-neutral-400 focus:outline-none"
                  style={{ borderColor: query ? accent : "#171717" }}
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
                  <h3 className="font-display text-lg font-bold tracking-[0.14em] text-neutral-900 sm:text-xl">{group.label}</h3>
                  <div className="h-px flex-1" style={{ background: rgba(accent, 0.3) }} />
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
            className="mx-auto max-w-xl px-6 py-8 text-center font-body text-sm text-neutral-600"
            style={{ border: `1px solid ${rgba(accent, 0.3)}`, background: rgba(accent, 0.06) }}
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
  const [imageError, setImageError] = useState(false);
  const variant = product.variants[variantIndex];
  const colorOption = findColorOption(product.options);
  if (!variant) return null;

  const href = `/senegal/product/${product.handle}?store=${store}`;
  const compareAt = variant.compareAtPrice;
  const isOnSale = compareAt && Number(compareAt.amount) > Number(variant.price.amount);
  const priceColor = textAccent(accent);
  // Shopify's featuredImage can come back null (no "featured" image
  // explicitly set) — or, for a photo that was just uploaded/edited and is
  // still propagating across Shopify's CDN, come back as an object with an
  // empty/missing url — even when the product clearly has photos. Fall back
  // to the first image in the gallery that actually has a url, so a
  // momentary Shopify-side hiccup shows the real photo instead of getting
  // stuck on the MØDE placeholder. A selected color variant with its own
  // assigned photo takes priority over both, so picking "Orange" here shows
  // the orange one without having to open the product page.
  const displayImage =
    (variant.image?.url ? variant.image : null) ??
    (product.images[variantIndex]?.url ? product.images[variantIndex] : null) ??
    (product.featuredImage?.url ? product.featuredImage : null) ??
    product.images.find((img) => img?.url) ??
    null;

  return (
    <article className="group overflow-hidden rounded-sm border border-neutral-200 bg-white shadow-sm transition hover:shadow-md">
      <Link
        href={href}
        className="relative block aspect-square w-full overflow-hidden bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
        aria-label={`View details for ${product.title}`}
      >
        {displayImage && !imageError ? (
          <Image
            src={displayImage.url}
            alt={displayImage.altText ?? product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-xl tracking-[0.15em] text-neutral-300">MØDE</div>
        )}
        {product.images.length > 1 && (
          <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2.5 py-1 font-body text-[10px] tracking-[0.1em] text-white">
            {product.images.length} PHOTOS
          </span>
        )}
      </Link>
      <div className="p-5">
        <Link href={href} className="text-left focus:outline-none">
          <p className="font-display text-xl font-bold tracking-[0.08em] text-neutral-900 transition-colors group-hover:text-neutral-700">{product.title}</p>
        </Link>
        {variant.sku && <p className="mt-1 font-body text-[10px] tracking-[0.12em] text-neutral-400">SKU {variant.sku}</p>}
        <p className="mt-4 flex items-baseline gap-2 font-body text-sm font-semibold" style={{ color: priceColor }}>
          {money(variant.price.amount, variant.price.currencyCode)}
          {isOnSale && compareAt && (
            <span className="font-body text-xs font-normal text-neutral-400 line-through">
              {money(compareAt.amount, compareAt.currencyCode)}
            </span>
          )}
        </p>
        {product.variants.length > 1 && (
          colorOption ? (
            <div className="mt-4">
              <ColorSwatches
                product={product}
                optionName={colorOption.name}
                variantIndex={variantIndex}
                onSelect={setVariantIndex}
                accent={accent}
                size="sm"
              />
            </div>
          ) : (
            <label className="mt-4 block font-body text-[10px] tracking-[0.15em] text-neutral-500">
              SELECT OPTION
              <select value={variantIndex} onChange={(event) => setVariantIndex(Number(event.target.value))} className="mt-2 block w-full border border-neutral-300 bg-white px-3 py-2 font-body text-sm text-neutral-900">
                {product.variants.map((item, index) => <option key={item.id} value={index} disabled={!item.availableForSale}>{item.title}{!item.availableForSale ? " — Sold out" : ""}</option>)}
              </select>
            </label>
          )
        )}
        <button
          type="button"
          disabled={!variant.availableForSale}
          onClick={() => onAdd(product, variantIndex)}
          className="mt-5 w-full px-4 py-3 font-body text-xs font-semibold tracking-[0.16em] transition disabled:cursor-not-allowed disabled:border-neutral-200 disabled:text-neutral-300"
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
        <Link href={href} className="mt-3 block w-full text-center font-body text-[11px] tracking-[0.15em] text-neutral-500 underline-offset-4 hover:text-neutral-800 hover:underline">
          VIEW DETAILS
        </Link>
      </div>
    </article>
  );
}
