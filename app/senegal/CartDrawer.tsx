"use client";

import { useState } from "react";
import { useCart } from "./CartContext";
import { money, rgba, fillTextColor, STORE_ACCENT } from "./marketplaceUtils";

/** Sits in the sticky bar on both the grid page and product detail pages —
 * reads activeStore from context so the count is always right regardless of
 * which page set it. */
export function CartButton() {
  const { activeStore, count, open } = useCart();
  const accent = STORE_ACCENT[activeStore];
  const itemCount = count(activeStore);

  return (
    <button
      type="button"
      onClick={open}
      className="rounded-full border px-4 py-2 font-body text-xs tracking-[0.16em] text-neutral-900 transition"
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
      CART {itemCount ? `(${itemCount})` : ""}
    </button>
  );
}

/** One drawer instance lives in app/senegal/layout.tsx and works for every
 * page under /senegal — visibility and which store's items it shows both
 * come from CartContext rather than page-specific props. */
export default function CartDrawer() {
  const { activeStore, itemsFor, updateQuantity, total, isOpen, close } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const accent = STORE_ACCENT[activeStore];
  const items = itemsFor(activeStore);
  const currency = items[0]?.currencyCode ?? "USD";

  const checkout = async () => {
    setCheckingOut(true);
    setError(null);
    try {
      const response = await fetch("/api/shopify/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          store: activeStore,
          lines: items.map(({ variantId, quantity }) => ({ merchandiseId: variantId, quantity })),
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

  if (!isOpen) return null;

  return (
    <aside
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={close}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-neutral-200 bg-white p-6 text-neutral-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold tracking-[0.12em]">YOUR CART</h2>
          <button type="button" onClick={close} className="font-body text-xs tracking-[0.15em] text-neutral-500 hover:text-neutral-900">
            CLOSE
          </button>
        </div>
        <div className="mt-7 flex flex-1 flex-col gap-4 overflow-y-auto">
          {!items.length && <p className="font-body text-sm text-neutral-500">Your cart is empty.</p>}
          {items.map((item) => (
            <div key={item.variantId} className="border-b border-neutral-200 pb-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold tracking-wide">{item.title}</p>
                  {item.variantTitle && <p className="font-body text-xs text-neutral-500">{item.variantTitle}</p>}
                </div>
                <p className="font-body text-sm">{money(item.amount, item.currencyCode)}</p>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <button type="button" onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="h-7 w-7 border border-neutral-300">−</button>
                <span className="font-body text-sm">{item.quantity}</span>
                <button type="button" onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="h-7 w-7 border border-neutral-300">+</button>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-neutral-200 pt-5">
          <div className="mb-4 flex justify-between font-display text-xl tracking-wide">
            <span>SUBTOTAL</span>
            <span>{money(String(total(activeStore)), currency)}</span>
          </div>
          {error && <p className="mb-3 font-body text-xs text-[#c23a2f]">{error}</p>}
          <button
            type="button"
            disabled={!items.length || checkingOut}
            onClick={checkout}
            className="w-full px-5 py-4 font-body text-xs font-semibold tracking-[0.18em] transition disabled:cursor-not-allowed disabled:opacity-40"
            style={{ backgroundColor: accent, color: fillTextColor(accent) }}
          >
            {checkingOut ? "OPENING CHECKOUT..." : "SECURE CHECKOUT"}
          </button>
          <p className="mt-3 text-center font-body text-[10px] tracking-wide text-neutral-400">PAYMENT, SHIPPING, AND TAXES ARE CONFIRMED AT SHOPIFY CHECKOUT.</p>
        </div>
      </div>
    </aside>
  );
}
