import type { MetadataRoute } from "next";

const BASE_URL = "https://enterm0de.com";

// Marketing/content routes only. Cart, checkout, and per-product/per-ticket
// dynamic routes ([handle], [type]) are transactional or infinite in number,
// not fixed pages to index, so they stay out of this static list.
const routes = [
  "",
  "/about",
  "/contact",
  "/basketball-training",
  "/trading",
  "/senegal",
  "/performance",
  "/1house",
  "/privacy",
  "/terms",
  "/refund-policy",
  "/shipping-policy",
  "/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
  }));
}
