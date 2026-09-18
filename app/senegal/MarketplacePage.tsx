import { headers } from "next/headers";
import MarketplaceTabs, { type TabKey } from "./MarketplaceTabs";
import HeroSlideshow, { type HeroImage } from "./HeroSlideshow";
import { getProducts, type StorefrontProduct } from "../lib/shopify";

const FALLBACK_HERO_IMAGE: HeroImage = { url: "/images/senegal/IMG_1519.jpeg", alt: "" };
const MAX_HERO_IMAGES = 8;

/** Pulls a handful of real product photos (both stores, featured image
 * only, de-duplicated) to cycle through behind the hero copy. Falls back to
 * the original static photo if Shopify has nothing to show yet. */
function buildHeroImages(...productLists: StorefrontProduct[][]): HeroImage[] {
  const seen = new Set<string>();
  const images: HeroImage[] = [];

  for (const products of productLists) {
    for (const product of products) {
      const url = product.featuredImage?.url;
      if (!url || seen.has(url)) continue;
      seen.add(url);
      images.push({ url, alt: product.featuredImage?.altText ?? product.title });
      if (images.length >= MAX_HERO_IMAGES) break;
    }
    if (images.length >= MAX_HERO_IMAGES) break;
  }

  return images.length ? images : [FALLBACK_HERO_IMAGE];
}

async function loadStore(store: "senegal" | "collectives", buyerIp?: string) {
  try {
    const products = await getProducts(store, buyerIp);
    return { products, unavailable: false };
  } catch (error) {
    console.error(`MØDE Marketplace: failed to load "${store}" Shopify products`, error);
    return { products: [] as StorefrontProduct[], unavailable: true };
  }
}

/** Shared marketplace page used by both /senegal and /collectives — each
 * route just picks which tab is active on load, so each store can be
 * linked to directly (e.g. from a separate Instagram bio) while still
 * living on one page with one shared data fetch. */
export default async function MarketplacePage({ initialTab }: { initialTab: TabKey }) {
  const headerList = await headers();
  const buyerIp = headerList.get("x-forwarded-for")?.split(",")[0]?.trim();

  const [senegal, collectives] = await Promise.all([
    loadStore("senegal", buyerIp),
    loadStore("collectives", buyerIp),
  ]);

  const heroImages = buildHeroImages(senegal.products, collectives.products);

  return (
    <main className="relative flex-1 overflow-hidden pt-16 text-neutral-900">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_0%,rgba(230,72,60,0.07),transparent_35%),linear-gradient(180deg,#ffffff_0%,#f8f6f2_100%)]" />
      <section className="relative overflow-hidden">
        <HeroSlideshow images={heroImages} />
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-24">
          <p className="font-body text-xs tracking-[0.3em] text-[#ffb3ac]">04 / THE MARKETPLACE REALM</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[0.9] tracking-[0.04em] text-white sm:text-7xl">MØDE<br />MARKETPLACE</h1>
          <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-white/80">Two stores, one MØDE. Senegal Marketplace brings authentic culture and craft; MØDE Collectives brings sneakers, streetwear, and jerseys. Shop directly, then complete your purchase through secure Shopify checkout.</p>
        </div>
      </section>

      <MarketplaceTabs senegal={senegal} collectives={collectives} initialTab={initialTab} />
    </main>
  );
}
