import type { StoreKey } from "../lib/shopify";

/** Single source of truth for each store's accent color — used by the tab
 * switcher, product cards, product detail pages, and the cart drawer, so
 * they can never drift out of sync with each other. */
export const STORE_ACCENT: Record<StoreKey, string> = {
  senegal: "#e6483c",
  collectives: "#F5D90A",
};

export const money = (amount: string, currencyCode: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: currencyCode }).format(Number(amount));

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgba(hex: string, a: number) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}
