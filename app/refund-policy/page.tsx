import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description:
    "MØDE's return and refund policy for MØDE Marketplace purchases — MØDE Collectives and Senegal Marketplace.",
};

export default function RefundPolicyPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center gap-10 bg-void-black px-4 py-24 text-center sm:px-12">
      <div className="flex flex-col items-center gap-2">
        <h1 className="font-display text-3xl font-bold tracking-[0.08em] text-electric-white sm:text-5xl">
          RETURN &amp; REFUND POLICY
        </h1>
        <p className="font-body text-xs tracking-[0.2em] text-electric-white/40">
          LAST UPDATED: AUGUST 5, 2026
        </p>
      </div>

      <div className="max-w-2xl rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left font-body text-xs leading-relaxed text-electric-white/70">
        This policy is a starting draft prepared for launch. It has not been
        reviewed by a licensed attorney, particularly the custom/wedding-attire
        order terms and the cosmetic &amp; consumable product notice — treat
        it as a working policy until legal review is complete.
      </div>

      <div className="flex max-w-2xl flex-col gap-6 text-left font-body text-sm leading-relaxed text-electric-white/75 sm:text-base">
        <p>
          This policy covers purchases made through MØDE Marketplace on
          enterm0de.com — MØDE Collectives and Senegal Marketplace, operated
          by Enter Mode Holdings LLC. It does not apply to MØDE Trading
          mentorship or 1House subscriptions, which are covered separately in
          our{" "}
          <Link
            href="/terms"
            className="text-voltage-gold hover:text-electric-yellow"
          >
            Terms of Service
          </Link>
          .
        </p>

        <h2 className="mt-2 font-display text-lg font-bold tracking-[0.1em] text-electric-white">
          PART 1 — MØDE COLLECTIVES
        </h2>
        <p className="text-electric-white/60">Sneakers, slides, and soccer jerseys — sourced authentic, sold direct.</p>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.1 ALL DROP SALES ARE FINAL
          </h3>
          <p className="text-electric-white/70">
            Because MØDE Collectives runs limited, single-unit-per-size drops,
            all drop sales are final. Returns or exchanges are only available
            if the item you received is materially different from what was
            described — wrong item, wrong size shipped, or a manufacturing
            defect.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.2 WRONG OR DEFECTIVE ITEMS
          </h3>
          <p className="text-electric-white/70">
            If you believe you received the wrong item or a defective item,
            contact us within 48 hours of delivery with your order number and
            photos. We will make it right.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.3 SIZING
          </h3>
          <p className="text-electric-white/70">
            Please confirm your size against the listing before purchasing.
            Because inventory is single-unit per size, we are not able to
            offer exchanges for sizing preference.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.4 SHIPPING &amp; LOCAL PICKUP
          </h3>
          <p className="text-electric-white/70">
            Orders ship within 2–3 business days of payment confirmation. The
            buyer is responsible for shipping cost unless otherwise stated in
            the listing. Local pickup in Austin, TX is available at no charge
            on select items — you may inspect the item at pickup before
            completing payment. Once an order ships, we are not responsible
            for carrier delays, but we will help track and resolve
            lost-package claims with the carrier.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.5 PRICING &amp; AVAILABILITY
          </h3>
          <p className="text-electric-white/70">
            All items are limited, single-drop inventory. Prices reflect item
            rarity, condition, and market resale value, and may be updated on
            future drops based on demand and availability. An item is not
            reserved until payment (or an agreed deposit) is received — first
            come, first served.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.6 HOW TO REQUEST A RETURN
          </h3>
          <p className="text-electric-white/70">
            Email{" "}
            <a
              href="mailto:connect@enterm0de.com"
              className="text-voltage-gold hover:text-electric-yellow"
            >
              connect@enterm0de.com
            </a>{" "}
            with your order number, photos, and reason for the request. We
            will confirm eligibility and provide next steps.
          </p>
        </div>

        <h2 className="mt-4 font-display text-lg font-bold tracking-[0.1em] text-electric-white">
          PART 2 — SENEGAL MARKETPLACE
        </h2>
        <p className="text-electric-white/60">Authentic Senegalese products, culture, and craftsmanship — sourced direct from Senegal.</p>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.1 MADE-TO-ORDER, CUSTOM &amp; LIMITED-DROP ITEMS
          </h3>
          <p className="text-electric-white/70">
            Made-to-order and custom-sized clothing and wedding/bridal attire
            are final sale and not eligible for return or exchange. Skincare
            and consumable products (shea butter, black soap, tea, coffee,
            bissap, baobab, moringa) are final sale once opened, for health
            and safety reasons. None of the above applies if an item arrives
            damaged, defective, or materially different from what was
            ordered — see Section 2.3.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.2 ELIGIBLE RETURNS &amp; EXCHANGES
          </h3>
          <p className="text-electric-white/70">
            Ready-to-ship (non-custom, non-made-to-order) clothing may be
            exchanged for size within 7 days of delivery if unworn and in
            its original condition; the buyer covers return shipping.
            Unopened skincare and consumable products may be returned within
            7 days of delivery.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.3 DAMAGED OR DEFECTIVE ITEMS
          </h3>
          <p className="text-electric-white/70">
            If an item arrives damaged, defective, or incorrect, contact us
            within 48 hours of delivery with your order number and photos of
            the issue. We will offer a replacement or full refund at no
            additional cost to you.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.4 HOW TO REQUEST A RETURN
          </h3>
          <p className="text-electric-white/70">
            Email{" "}
            <a
              href="mailto:connect@enterm0de.com"
              className="text-voltage-gold hover:text-electric-yellow"
            >
              connect@enterm0de.com
            </a>{" "}
            with your order number and reason for the return. We will
            confirm eligibility and provide next steps before you ship
            anything back.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.5 REFUND PROCESSING
          </h3>
          <p className="text-electric-white/70">
            Approved refunds are issued to your original payment method
            within{" "}
            <span className="italic text-electric-white/50">
              [X business days — TBD]
            </span>{" "}
            of us receiving the returned item. Original shipping costs are
            non-refundable unless the return is due to our error.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.6 RETURN SHIPPING COSTS
          </h3>
          <p className="text-electric-white/70">
            The buyer covers return shipping for eligible size exchanges on
            ready-to-ship clothing. If an item arrived damaged, defective, or
            incorrect, we cover the cost.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.7 SHIPPING
          </h3>
          <p className="text-electric-white/70">
            Orders ship within 3–5 business days of payment confirmation, or
            per the timeline noted for made-to-order/custom wedding attire.
            The buyer is responsible for shipping cost unless otherwise
            stated on the listing. Local pickup in Austin, TX is available on
            select items. International shipping availability is noted per
            product as the marketplace grows.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.8 CUSTOM SIZING &amp; WEDDING ATTIRE
          </h3>
          <p className="text-electric-white/70">
            Wedding and bridal attire is available in standard and custom
            sizing. Custom-sized and made-to-order pieces require a
            non-refundable deposit to begin production, are final sale, and
            carry a longer production timeline communicated at the time of
            order. Please confirm your measurements carefully before
            ordering.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            CONTACT (BOTH STORES)
          </h3>
          <p className="text-electric-white/70">
            <a
              href="mailto:connect@enterm0de.com"
              className="text-voltage-gold hover:text-electric-yellow"
            >
              connect@enterm0de.com
            </a>
          </p>
        </div>
      </div>

      <Link
        href="/"
        className="font-body text-sm tracking-[0.2em] text-voltage-gold hover:text-electric-yellow"
      >
        ← BACK TO THE REALM
      </Link>
    </div>
  );
}
