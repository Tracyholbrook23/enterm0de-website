"use client";

import { useState } from "react";
import Link from "next/link";
import MarketplaceStore from "./SenegalStore";
import type { StorefrontProduct } from "../lib/shopify";
import { textAccent } from "./marketplaceUtils";
import CustomOrderForm from "./CustomOrderForm";

type StoreData = { products: StorefrontProduct[]; unavailable: boolean };

const TABS = [
  { key: "senegal", label: "SENEGAL MARKETPLACE", accent: "#e6483c" },
  { key: "collectives", label: "MØDE COLLECTIVES", accent: "#F5D90A" },
] as const;

export type TabKey = (typeof TABS)[number]["key"];

function ActivatingSoon({ accent, label }: { accent: string; label: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-8">
      <div className="border px-6 py-8" style={{ borderColor: `${accent}4d`, background: `${accent}14` }}>
        <p className="font-display text-xl tracking-[0.1em] text-neutral-900">{label} — ACTIVATING SOON</p>
        <p className="mt-2 font-body text-sm text-neutral-600">The product connection is being finalized. Please check back shortly.</p>
      </div>
    </section>
  );
}

export default function MarketplaceTabs({
  senegal,
  collectives,
  initialTab = "senegal",
}: {
  senegal: StoreData;
  collectives: StoreData;
  /** Which tab is active on first render — lets /senegal and /collectives
   * link straight to their own store (e.g. from separate Instagram bios)
   * while sharing this one component. */
  initialTab?: TabKey;
}) {
  const [tab, setTab] = useState<TabKey>(initialTab);
  const active = TABS.find((t) => t.key === tab)!;

  return (
    <>
      <div className="sticky top-16 z-30 border-y border-neutral-200 bg-white/90 backdrop-blur">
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
                    ? { borderColor: t.accent, background: `${t.accent}22`, color: "#171717" }
                    : { borderColor: "rgba(0,0,0,0.14)", color: "rgba(23,23,23,0.5)" }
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
          {senegal.unavailable ? (
            <ActivatingSoon accent={active.accent} label="SENEGAL MARKETPLACE" />
          ) : (
            <MarketplaceStore
              store="senegal"
              products={senegal.products}
              accent={active.accent}
              tagline="SHOP THE CULTURE"
              emptyMessage="The marketplace is preparing its first drop. Check back soon."
            />
          )}

          <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-8">
            <div className="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50 px-5 py-5 font-body text-xs leading-relaxed text-neutral-600">
              <p><span className="text-neutral-800">Skincare &amp; consumables:</span> Shea butter, black soap, tea, coffee, bissap, baobab, and moringa products are imported and sold as traditionally prepared products. They have not been evaluated by the U.S. Food and Drug Administration. We recommend a patch test for skincare items and consulting a healthcare provider if you have known allergies, are pregnant or nursing, or have a medical condition, before use or consumption.</p>
              <p>MØDE Senegal Marketplace ships worldwide within 3–5 business days of payment confirmation, or per the timeline noted for made-to-order/custom-tailored and wedding attire; international orders may be subject to customs fees or import duties. See our <Link href="/shipping-policy" className="underline" style={{ color: textAccent(active.accent) }}>Shipping Policy</Link> and <Link href="/refund-policy" className="underline" style={{ color: textAccent(active.accent) }}>Return &amp; Refund Policy</Link> for full details.</p>
              <p className="text-neutral-400">MØDE Senegal Marketplace is an independent retailer sourcing authentic products directly from Senegal, West Africa. Product names, cultural terms, and traditional garment styles referenced on this site describe the products offered and are not trademarks of MØDE. Any third-party brand names mentioned are the property of their respective owners.</p>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-8">
            <div
              className="rounded-2xl border-2 px-6 py-10 shadow-[0_8px_30px_-12px_rgba(230,72,60,0.25)] sm:px-10 sm:py-12"
              style={{
                borderColor: `${active.accent}4d`,
                background: `linear-gradient(160deg, ${active.accent}17 0%, #ffffff 55%)`,
              }}
            >
              <span
                className="mb-4 inline-flex w-fit items-center rounded-full px-3 py-1 font-display text-[11px] font-bold tracking-[0.14em] text-white"
                style={{ background: active.accent }}
              >
                CUSTOM ORDERS
              </span>
              <p className="font-body text-xs tracking-[0.3em]" style={{ color: textAccent(active.accent) }}>
                MADE TO ORDER &middot; DAKAR TO YOU
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-[0.04em] text-neutral-900 sm:text-3xl">
                Design it your way, we&rsquo;ll craft it.
              </h2>
              <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-neutral-600">
                Tell us your idea, your size, or a design you love &mdash; our tailors in Senegal will
                bring it to life. Every custom piece is handmade and shipped worldwide.
              </p>
              <div className="mt-8 max-w-2xl">
                <CustomOrderForm />
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="mx-auto max-w-6xl px-4 pb-4 pt-14 sm:px-8 sm:pt-20">
            <p className="font-body text-xs tracking-[0.3em]" style={{ color: textAccent(active.accent) }}>SNEAKERS · STREETWEAR · JERSEYS</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[0.06em] text-neutral-900 sm:text-3xl">100% authentic. Zero replicas.</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <p className="font-body text-sm leading-relaxed text-neutral-600">MØDE Collectives sources authentic sneakers, slides, and soccer jerseys through authorized retailers and direct connections, including a sourcing pipeline through Senegal. Every item is genuine — no replicas, ever. We run limited drops, not a standing warehouse, so availability by size and colorway is real and changes fast.</p>
              <p className="font-body text-sm leading-relaxed text-neutral-600">Every item listed is 100% authentic and sourced through authorized retail channels. We do not sell replicas, first-copies, or unauthorized reproductions of any kind. Product photos are of the actual item unless otherwise noted, and supplier documentation is retained for every SKU.</p>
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
              emptyMessage="The next drop is being prepared. Check back soon."
            />
          )}

          <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-8">
            <div className="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50 px-5 py-5 font-body text-xs leading-relaxed text-neutral-600">
              <p><span className="text-neutral-800">Returns:</span> We accept returns within 14 days of delivery for unworn, unused items in original condition with tags/packaging intact. Watches &amp; jewelry must be returned unworn in original packaging — a diamond tester verification may be requested. Contact us with your order number to start a return.</p>
              <p>Orders ship within 2–3 business days of payment confirmation. The buyer covers shipping cost unless otherwise stated. Local pickup in Austin, TX is available at no charge on select items, with the option to inspect the item before completing payment. See our <Link href="/shipping-policy" className="underline" style={{ color: textAccent(active.accent) }}>Shipping Policy</Link> and <Link href="/refund-policy" className="underline" style={{ color: textAccent(active.accent) }}>Return &amp; Refund Policy</Link> for full details.</p>
              <p className="text-neutral-400">MØDE Collectives is an independent retailer of authentic, previously-unreleased-to-market, and resale merchandise. We are not affiliated with, sponsored by, or endorsed by Nike, Adidas, Saucony, NOCTA, or any other brand, league, or team featured on this site. All trademarks, logos, and brand names are the property of their respective owners and are used only to accurately describe the products offered.</p>
            </div>
          </section>
        </>
      )}
    </>
  );
}
