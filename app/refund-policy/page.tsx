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
          LAST UPDATED: AUGUST 27, 2026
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
          by Enter Mode Holdings LLC. For shipping rates, delivery
          timelines, and tracking, see our{" "}
          <Link
            href="/shipping-policy"
            className="text-voltage-gold hover:text-electric-yellow"
          >
            Shipping Policy
          </Link>
          . This page does not apply to MØDE Trading mentorship or 1House
          subscriptions, which are covered separately in our{" "}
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
        <p className="text-electric-white/60">Sneakers, streetwear, jerseys, watches &amp; jewelry — sourced authentic, sold direct.</p>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.1 STANDARD RETURNS
          </h3>
          <p className="text-electric-white/70">
            We accept returns within 14 days of delivery for unworn, unused
            items in original condition with tags/packaging intact. To start
            a return, contact us with your order number.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.2 WATCHES &amp; JEWELRY
          </h3>
          <p className="text-electric-white/70">
            Due to the nature of iced-out/moissanite pieces, items must be
            returned in their original packaging with no signs of wear. A
            diamond tester verification may be requested to confirm the
            item&rsquo;s condition matches what was shipped.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.3 DAMAGED OR DEFECTIVE ITEMS
          </h3>
          <p className="text-electric-white/70">
            If your item arrives damaged or with a manufacturing defect,
            contact us within 48 hours of delivery with photos of the issue.
            We&rsquo;ll work with you on a replacement or refund.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.4 REFUNDS
          </h3>
          <p className="text-electric-white/70">
            Once your return is received and inspected, we&rsquo;ll notify
            you of approval status. Approved refunds are issued to your
            original payment method within 5–10 business days.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.5 RETURN SHIPPING
          </h3>
          <p className="text-electric-white/70">
            Customers are responsible for return shipping costs unless the
            item was damaged, defective, or incorrect.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.6 NON-RETURNABLE ITEMS
          </h3>
          <ul className="list-disc space-y-1 pl-5 text-electric-white/70">
            <li>Sale or clearance items</li>
            <li>Items without original tags/packaging</li>
            <li>Earrings and other items where hygiene applies (if selling this category)</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.7 PRICING &amp; AVAILABILITY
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
            1.8 HOW TO REQUEST A RETURN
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
            2.1 STANDARD ITEMS
          </h3>
          <p className="text-electric-white/70">
            We accept returns within 14 days of delivery for unworn,
            unwashed items in original condition with tags attached. To
            start a return, contact us with your order number.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.2 CUSTOM-TAILORED ITEMS
          </h3>
          <p className="text-electric-white/70">
            Because custom-tailored pieces are made to order, all sales are
            final — we cannot accept returns or exchanges unless the item
            arrives damaged or defective.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.3 DAMAGED OR DEFECTIVE ITEMS
          </h3>
          <p className="text-electric-white/70">
            If your item arrives damaged or with a manufacturing defect,
            contact us within 48 hours of delivery with photos of the issue.
            We&rsquo;ll work with you on a replacement or refund.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.4 REFUNDS
          </h3>
          <p className="text-electric-white/70">
            Once your return is received and inspected, we&rsquo;ll notify
            you of approval status. Approved refunds are issued to your
            original payment method within 5–10 business days.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.5 RETURN SHIPPING
          </h3>
          <p className="text-electric-white/70">
            Customers are responsible for return shipping costs unless the
            item was damaged, defective, or incorrect.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.6 NON-RETURNABLE ITEMS
          </h3>
          <ul className="list-disc space-y-1 pl-5 text-electric-white/70">
            <li>Custom-tailored/made-to-order pieces (unless damaged/defective)</li>
            <li>Sale or clearance items</li>
            <li>Items without original tags/packaging</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.7 SKINCARE &amp; CONSUMABLE PRODUCTS
          </h3>
          <p className="text-electric-white/70">
            Skincare and consumable products (shea butter, black soap, tea,
            coffee, bissap, baobab, moringa) are final sale once opened, for
            health and safety reasons. This does not apply if an item arrives
            damaged, defective, or materially different from what was
            ordered — see Section 2.3.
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
            2.9 HOW TO REQUEST A RETURN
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
