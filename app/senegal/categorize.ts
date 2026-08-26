import type { StorefrontProduct } from "../lib/shopify";

/** Buckets products into a small, stable set of storefront sections based on
 * whatever Shopify category/type/tags Mo has set — instead of hardcoding
 * per-product rules, so a new product he adds sorts itself automatically as
 * long as it's tagged/categorized in Shopify (or even if it isn't — it just
 * falls into "More From MØDE" rather than being dropped). */
const CATEGORY_RULES: Array<{ label: string; test: (haystack: string) => boolean }> = [
  {
    label: "Skincare & Beauty",
    test: (h) => /skincare|soap|shea|body wash|body butter|shampoo|cologne|personal care|beauty|perfume/.test(h),
  },
  { label: "Hair", test: (h) => /hair/.test(h) },
  {
    label: "Clothing & Accessories",
    test: (h) => /clothing|apparel|wedding|bridal|handbag|wallet|accessor|jewelry|footwear|sneaker|jersey/.test(h),
  },
  { label: "Food & Drink", test: (h) => /food|beverage|syrup|fruit|\btea\b|coffee/.test(h) },
  { label: "Home & Fragrance", test: (h) => /air freshener|home|fragrance|candle/.test(h) },
];

const FALLBACK_LABEL = "More From MØDE";

export function categorizeProduct(product: StorefrontProduct): string {
  const haystack = [product.category, product.productType, ...(product.tags ?? [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  const match = CATEGORY_RULES.find((rule) => rule.test(haystack));
  return match?.label ?? FALLBACK_LABEL;
}

export function groupByCategory(products: StorefrontProduct[]): Array<{ label: string; products: StorefrontProduct[] }> {
  const groups = new Map<string, StorefrontProduct[]>();
  for (const product of products) {
    const label = categorizeProduct(product);
    const list = groups.get(label) ?? [];
    list.push(product);
    groups.set(label, list);
  }

  const order = [...CATEGORY_RULES.map((rule) => rule.label), FALLBACK_LABEL];
  return order
    .filter((label) => groups.has(label))
    .map((label) => ({ label, products: groups.get(label)! }));
}
