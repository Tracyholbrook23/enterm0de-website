"use client";

import { useState } from "react";
import Link from "next/link";
import SenegalGallery from "./SenegalGallery";
import MarketplaceStore from "./SenegalStore";
import type { StorefrontProduct } from "../lib/shopify";

type StoreData = { products: StorefrontProduct[]; unavailable: boolean };

const TABS = [
  { key: "senegal", label: "SENEGAL MARKETPLACE", accent: "#e6483c" },
  { key: "collectives", label: "MØDE COLLECTIVES", accent: "#F5D90A" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function ActivatingSoon({ accent, label }: { accent: string; label: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-8">
      <div className="border px-6 py-8" style={{ borderColor: `${accent}4d`, background: `${accent}1a` }}>
        <p className="font-display text-xl tracking-[0.1em]">{label} — ACTIVATING SOON</p>
        <p className="mt-2 font-body text-sm text-electric-white/65">The product connection is being finalized. Please check back shortly.</p>
      </div>
    </section>
  );
}

export default function MarketplaceTabs({
  senegal,
  collectives,
}: {
  senegal: StoreData;
  collectives: StoreData;
}) {
  const [tab, setTab] = useState<TabKey>("senegal");
  const active = TABS.find((t) => t.key === tab)!;

  return (
    <>
      <div className="sticky top-16 z-30 border-y border-white/10 bg-void-black/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 sm:px-8">
          {TABS.map((t) => {
            const isActive = t.key === tab;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className="shrink-0 rounded-full border px-5 py-2 font-body text-xs font-semibold tracking-[0.16em] transition"
                style={
                  isActive
                    ? { borderColor: t.accent, background: `${t.accent}22`, color: "#F5F5F5" }
                    : { borderColor: "rgba(255,255,255,0.15)", color: "rgba(245,245,245,0.55)" }
                }
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === "senegal" ? (
        <>
          <section className="mx-auto max-w-6xl px-4 pb-4 pt-14 sm:px-8 sm:pt-20">
            <p className="font-body text-xs tracking-[0.3em]" style={{ color: active.accent }}>DIRECT FROM SENEGAL</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[0.06em] sm:text-3xl">Authentic. Sourced with intention.</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <p className="font-body text-sm leading-relaxed text-electric-white/65">MØDE Senegal Marketplace connects authentic Senegalese products, clothing, and culture to customers in the United States. Every product is sourced directly through family and personal connections in Senegal — traditional clothing, wedding and bridal attire, shea butter, black soap, natural skincare, teas, and cultural accessories.</p>
              <p className="font-body text-sm leading-relaxed text-electric-white/65">Our mission is to share genuine Senegalese craftsmanship and culture with a global audience, not to replicate or mass-produce it. We do not sell mass-produced imitations of traditional Senegalese garments or goods — product photos reflect the actual item, or a true representative sample for made-to-order pieces (noted on the listing).</p>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-8">
            <p className="font-body text-xs tracking-[0.3em]" style={{ color: active.accent }}>CULTURE &amp; COMMUNITY</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[0.06em] sm:text-3xl">Rooted in Senegal.</h2>
            <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-electric-white/60">A look at the people, places, and pieces behind the marketplace.</p>
            <div className="mt-8">
              <SenegalGallery />
            </div>
          </section>

          {senegal.unavailable ? (
            <ActivatingSoon accent={active.accent} label="SENEGAL MARKETPLACE" />
          ) : (
            <MarketplaceStore
              store="senegal"
              products={senegal.products}
              accent={active.accent}
              tagline="SHOP THE CULTURE"
              fallbackDescription="Limited release from Senegal Marketplace."
              emptyMessage="The marketplace is preparing its first drop. Check back soon."
            />
          )}

          <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-8">
            <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-5 font-body text-xs leading-relaxed text-electric-white/55">
              <p><span className="text-electric-white/75">Skincare &amp; consumables:</span> Shea butter, black soap, tea, coffee, bissap, baobab, and moringa products are imported and sold as traditionally prepared products. They have not been evaluated by the U.S. Food and Drug Administration. We recommend a patch test for skincare items and consulting a healthcare provider if you have known allergies, are pregnant or nursing, or have a medical condition, before use or consumption.</p>
              <p>Orders ship within 3–5 business days of payment confirmation, or per the timeline noted for made-to-order/custom wedding attire. See our <Link href="/refund-policy" className="text-voltage-gold hover:text-electric-yellow">Return &amp; Refund Policy</Link> for shipping and return details.</p>
              <p className="text-electric-white/40">MØDE Senegal Marketplace is an independent retailer sourcing authentic products directly from Senegal, West Africa. Product names, cultural terms, and traditional garment styles referenced on this site describe the products offered and are not trademarks of MØDE. Any third-party brand names mentioned are the property of their respective owners.</p>
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="mx-auto max-w-6xl px-4 pb-4 pt-14 sm:px-8 sm:pt-20">
            <p className="font-body text-xs tracking-[0.3em]" style={{ color: active.accent }}>SNEAKERS · STREETWEAR · JERSEYS</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[0.06em] sm:text-3xl">100% authentic. Zero replicas.</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <p className="font-body text-sm leading-relaxed text-electric-white/65">MØDE Collectives sources authentic sneakers, slides, and soccer jerseys through authorized retailers and direct connections, including a sourcing pipeline through Senegal. Every item is genuine — no replicas, ever. We run limited drops, not a standing warehouse, so availability by size and colorway is real and changes fast.</p>
              <p className="font-body text-sm leading-relaxed text-electric-white/65">Every item listed is 100% authentic and sourced through authorized retail channels. We do not sell replicas, first-copies, or unauthorized reproductions of any kind. Product photos are of the actual item unless otherwise noted, and supplier documentation is retained for every SKU.</p>
            </div>
          </section>

          {collectives.unavailable ? (
            <ActivatingSoon accent={active.accent} label="MØDE COLLECTIVES" />
          ) : (
            <MarketplaceStore
              store="collectives"
              products={collectives.products}
              accent={active.accent}
              tagline="SHOP THE DROP"
              fallbackDescription="Limited release from MØDE Collectives."
              emptyMessage="The next drop is being prepared. Check back soon."
            />
          )}

          <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-8">
            <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-5 font-body text-xs leading-relaxed text-electric-white/55">
              <p><span className="text-electric-white/75">Single-unit drops:</span> Because MØDE Collectives runs limited, single-unit-per-size drops, all drop sales are final unless the item received is materially different from what was described — wrong item, wrong size shipped, or a manufacturing defect. Contact us within 48 hours of delivery with photos and we&rsquo;ll make it right. Please confirm your size against the listing before purchasing; single-unit inventory means we can&rsquo;t offer exchanges for sizing preference.</p>
              <p>Orders ship within 2–3 business days of payment confirmation. The buyer covers shipping cost unless otherwise stated. Local pickup in Austin, TX is available at no charge on select items, with the option to inspect the item before completing payment. See our <Link href="/refund-policy" className="text-voltage-gold hover:text-electric-yellow">Return &amp; Refund Policy</Link> for full details.</p>
              <p className="text-electric-white/40">MØDE Collectives is an independent retailer of authentic, previously-unreleased-to-market, and resale merchandise. We are not affiliated with, sponsored by, or endorsed by Nike, Adidas, Saucony, NOCTA, or any other brand, league, or team featured on this site. All trademarks, logos, and brand names are the property of their respective owners and are used only to accurately describe the products offered.</p>
            </div>
          </section>
        </>
      )}
    </>
  );
}
