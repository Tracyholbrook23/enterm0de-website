import type { StoreKey, StorefrontProduct } from "../lib/shopify";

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

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => c / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** For an accent color used as literal text (price, small labels) on the
 * light marketplace background — darkens colors that are too light to read
 * as text on white (the Collectives gold, mainly) and leaves an
 * already-dark accent (the Senegal red) untouched. */
export function textAccent(hex: string): string {
  if (relativeLuminance(hex) < 0.6) return hex;
  const [r, g, b] = hexToRgb(hex);
  const darken = (c: number) => Math.round(c * 0.55);
  return `rgb(${darken(r)}, ${darken(g)}, ${darken(b)})`;
}

/** Readable text color to place on top of a solid accent fill (a filled
 * button, for example) — white on the darker accents, near-black on
 * lighter ones like gold. */
export function fillTextColor(hex: string): string {
  return relativeLuminance(hex) > 0.6 ? "#111111" : "#ffffff";
}
/** Matches a product option named "Color"/"Colour" (any case) — the option
 * we render as clickable photo swatches instead of a plain text dropdown. */
const COLOR_OPTION_PATTERN = /colou?r/i;

export function findColorOption(
  options: StorefrontProduct["options"],
): StorefrontProduct["options"][number] | null {
  return options.find((option) => COLOR_OPTION_PATTERN.test(option.name)) ?? null;
}

/** The value a given variant has for a named option, e.g. "Black" for the
 * "Color" option — falls back to the variant's raw title if the option
 * wasn't found (shouldn't normally happen, but keeps a label on screen). */
export function variantOptionValue(
  variant: StorefrontProduct["variants"][number],
  optionName: string,
): string {
  return variant.selectedOptions.find((selected) => selected.name === optionName)?.value ?? variant.title;
}
