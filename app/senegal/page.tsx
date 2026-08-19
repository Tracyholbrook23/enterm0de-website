import type { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";
import MarketplaceTabs from "./MarketplaceTabs";
import { getProducts, type StorefrontProduct } from "../lib/shopify";

export const metadata: Metadata = {
  title: "MØDE Marketplace",
  description:
    "Shop MØDE Marketplace — Senegal Marketplace's authentic culture and craft, plus MØDE Collectives' sneakers, streetwear, and jerseys.",
};

async function loadStore(store: "senegal" | "collectives", buyerIp?: string) {
  try {
    const products = await getProducts(store, buyerIp);
    return { products, unavailable: false };
  } catch (error) {
    console.error(`MØDE Marketplace: failed to load "${store}" Shopify products`, error);
    return { products: [] as StorefrontProduct[], unavailable: true };
  }
}

export default async function SenegalPage() {
  const headerList = await headers();
  const buyerIp = headerList.get("x-forwarded-for")?.split(",")[0]?.trim();

  const [senegal, collectives] = await Promise.all([
    loadStore("senegal", buyerIp),
    loadStore("collectives", buyerIp),
  ]);

  return (
    <main className="relative flex-1 overflow-hidden pt-16">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_0%,rgba(230,72,60,0.24),transparent_30%),linear-gradient(180deg,#0e0909_0%,#050505_42%)]" />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/senegal/IMG_1519.jpeg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,5,5,.35) 0%, rgba(5,5,5,.75) 60%, #050505 96%), linear-gradient(90deg, rgba(5,5,5,.8) 0%, rgba(5,5,5,.2) 55%)",
            }}
          />
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-24">
          <p className="font-body text-xs tracking-[0.3em] text-[#ff8279]">04 / THE MARKETPLACE REALM</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[0.9] tracking-[0.04em] sm:text-7xl">MØDE<br />MARKETPLACE</h1>
          <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-electric-white/70">Two stores, one MØDE. Senegal Marketplace brings authentic culture and craft; MØDE Collectives brings sneakers, streetwear, and jerseys. Shop directly, then complete your purchase through secure Shopify checkout.</p>
        </div>
      </section>

      <MarketplaceTabs senegal={senegal} collectives={collectives} />
    </main>
  );
}
