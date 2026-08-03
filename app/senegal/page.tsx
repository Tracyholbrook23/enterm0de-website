import type { Metadata } from "next";
import { headers } from "next/headers";
import SenegalStore from "./SenegalStore";
import { getProducts, type StorefrontProduct } from "../lib/shopify";

export const metadata: Metadata = {
  title: "Senegal Marketplace",
  description: "Shop Senegal Marketplace — curated MØDE releases rooted in culture and movement.",
};

export default async function SenegalPage() {
  let products: StorefrontProduct[] = [];
  let unavailable = false;

  try {
    const headerList = await headers();
    const buyerIp = headerList.get("x-forwarded-for")?.split(",")[0]?.trim();
    products = await getProducts(buyerIp);
  } catch (error) {
    console.error("Senegal marketplace: failed to load Shopify products", error);
    unavailable = true;
  }

  return (
    <main className="relative flex-1 overflow-hidden pt-16">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_0%,rgba(230,72,60,0.24),transparent_30%),linear-gradient(180deg,#0e0909_0%,#050505_42%)]" />
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-24">
        <p className="font-body text-xs tracking-[0.3em] text-[#ff8279]">04 / THE CULTURE REALM</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[0.9] tracking-[0.04em] sm:text-7xl">SENEGAL<br />MARKETPLACE</h1>
        <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-electric-white/70">Culture, identity, and limited releases. Shop MØDE directly, then complete your purchase through secure Shopify checkout.</p>
      </section>
      {unavailable ? <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-8"><div className="border border-[#e6483c]/30 bg-[#e6483c]/10 px-6 py-8"><p className="font-display text-xl tracking-[0.1em]">MARKETPLACE ACTIVATING SOON</p><p className="mt-2 font-body text-sm text-electric-white/65">The product connection is being finalized. Please check back shortly.</p></div></section> : <SenegalStore products={products} />}
    </main>
  );
}
