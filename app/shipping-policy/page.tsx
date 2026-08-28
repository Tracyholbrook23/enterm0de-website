import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description:
    "MØDE's shipping policy for MØDE Marketplace purchases — MØDE Collectives and Senegal Marketplace.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center gap-10 bg-void-black px-4 py-24 text-center sm:px-12">
      <div className="flex flex-col items-center gap-2">
        <h1 className="font-display text-3xl font-bold tracking-[0.08em] text-electric-white sm:text-5xl">
          SHIPPING POLICY
        </h1>
        <p className="font-body text-xs tracking-[0.2em] text-electric-white/40">
          LAST UPDATED: AUGUST 27, 2026
        </p>
      </div>

      <div className="max-w-2xl rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left font-body text-xs leading-relaxed text-electric-white/70">
        This policy is a starting draft prepared for launch. It has not been
        reviewed by a licensed attorney — treat it as a working policy until
        legal review is complete.
      </div>

      <div className="flex max-w-2xl flex-col gap-6 text-left font-body text-sm leading-relaxed text-electric-white/75 sm:text-base">
        <p>
          This policy covers shipping for purchases made through MØDE
          Marketplace on enterm0de.com — MØDE Collectives and Senegal
          Marketplace, operated by Enter Mode Holdings LLC. For returns and
          refunds, see our{" "}
          <Link
            href="/refund-policy"
            className="text-voltage-gold hover:text-electric-yellow"
          >
            Return &amp; Refund Policy
          </Link>
          .
        </p>

        <h2 className="mt-2 font-display text-lg font-bold tracking-[0.1em] text-electric-white">
          PART 1 — MØDE COLLECTIVES
        </h2>
        <p className="text-electric-white/60">Sneakers, streetwear, jerseys, watches &amp; jewelry — sourced authentic, sold direct.</p>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.1 PROCESSING &amp; SHIPPING TIME
          </h3>
          <p className="text-electric-white/70">
            Orders ship within 2–3 business days of payment confirmation.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.2 SHIPPING COSTS &amp; LOCAL PICKUP
          </h3>
          <p className="text-electric-white/70">
            The buyer is responsible for shipping cost unless otherwise
            stated in the listing. Local pickup in Austin, TX is available at
            no charge on select items — you may inspect the item at pickup
            before completing payment.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.3 DELAYS
          </h3>
          <p className="text-electric-white/70">
            While we do our best to meet estimated timelines, delays can
            occur due to customs processing, carrier issues, or high order
            volume. We&rsquo;ll keep you updated if your order is running
            behind.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1.4 LOST OR DELAYED PACKAGES
          </h3>
          <p className="text-electric-white/70">
            Once an order ships, we are not responsible for carrier delays,
            but we will help track and resolve lost-package claims with the
            carrier.
          </p>
        </div>

        <h2 className="mt-4 font-display text-lg font-bold tracking-[0.1em] text-electric-white">
          PART 2 — SENEGAL MARKETPLACE
        </h2>
        <p className="text-electric-white/60">Authentic Senegalese products, culture, and craftsmanship — sourced direct from Senegal.</p>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.1 PROCESSING &amp; SHIPPING TIME
          </h3>
          <p className="text-electric-white/70">
            Orders ship within 3–5 business days of payment confirmation, or
            per the timeline noted for made-to-order/custom-tailored and
            wedding attire.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.2 SHIPPING RATES
          </h3>
          <p className="text-electric-white/70">
            Shipping costs are calculated at checkout based on your location
            and order size. Local pickup in Austin, TX is available on
            select items.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.3 WORLDWIDE SHIPPING
          </h3>
          <p className="text-electric-white/70">
            MØDE Senegal Marketplace ships worldwide. Please note that
            international orders may be subject to customs fees, import
            duties, or taxes imposed by your country — these are the
            responsibility of the customer and are not included in the item
            price or shipping cost.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.4 TRACKING
          </h3>
          <p className="text-electric-white/70">
            A tracking number will be provided via email once your order
            ships. Please allow 24–48 hours for tracking information to
            update.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2.5 DELAYS
          </h3>
          <p className="text-electric-white/70">
            While we do our best to meet estimated timelines, delays can
            occur due to customs processing, carrier issues, or high order
            volume — especially for custom-tailored pieces. We&rsquo;ll keep
            you updated if your order is running behind.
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
