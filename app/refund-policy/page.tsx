import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description:
    "MØDE's return and refund policy for Senegal Marketplace purchases.",
};

export default function RefundPolicyPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center gap-10 bg-void-black px-4 py-24 text-center sm:px-12">
      <div className="flex flex-col items-center gap-2">
        <h1 className="font-display text-3xl font-bold tracking-[0.08em] text-electric-white sm:text-5xl">
          RETURN &amp; REFUND POLICY
        </h1>
        <p className="font-body text-xs tracking-[0.2em] text-electric-white/40">
          LAST UPDATED: JULY 16, 2026
        </p>
      </div>

      <div className="max-w-2xl rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left font-body text-xs leading-relaxed text-electric-white/70">
        Senegal Marketplace has not launched yet, so this policy is a draft
        prepared in advance. It has not been reviewed by an attorney and
        several details (processing timeframes, shipping cost handling) are
        placeholders until the store, payment processor, and shipping setup
        are finalized. Do not treat this as active/binding until the store
        goes live and this notice is removed.
      </div>

      <div className="flex max-w-2xl flex-col gap-6 text-left font-body text-sm leading-relaxed text-electric-white/75 sm:text-base">
        <p>
          This policy covers purchases made through the Senegal Marketplace
          on enterm0de.com, operated by M0DE Holdings LLC. It does not apply
          to MØDE Trading mentorship or 1House subscriptions, which are
          covered separately in our{" "}
          <Link
            href="/terms"
            className="text-voltage-gold hover:text-electric-yellow"
          >
            Terms of Service
          </Link>
          .
        </p>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1. MADE-TO-ORDER &amp; LIMITED-DROP ITEMS
          </h2>
          <p className="text-electric-white/70">
            Many Senegal Marketplace products are made-to-order or released
            as limited drops tied to authentic, small-batch sourcing. Because
            of this, made-to-order items are final sale and not eligible for
            return or exchange unless the item arrives damaged or
            defective.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2. ELIGIBLE RETURNS
          </h2>
          <p className="text-electric-white/70">
            For in-stock (non-made-to-order) items, we accept returns within{" "}
            <span className="italic text-electric-white/50">
              [X days — TBD]
            </span>{" "}
            of delivery, provided the item is unused, unworn, and in its
            original packaging.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            3. DAMAGED OR DEFECTIVE ITEMS
          </h2>
          <p className="text-electric-white/70">
            If an item arrives damaged or defective, contact us within{" "}
            <span className="italic text-electric-white/50">
              [X days — TBD]
            </span>{" "}
            of delivery with your order number and photos of the issue. We
            will offer a replacement or full refund at no additional cost to
            you.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            4. HOW TO REQUEST A RETURN
          </h2>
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
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            5. REFUND PROCESSING
          </h2>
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
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            6. RETURN SHIPPING COSTS
          </h2>
          <p className="text-electric-white/70">
            Unless the item arrived damaged or defective,{" "}
            <span className="italic text-electric-white/50">
              [return shipping cost owner — TBD]
            </span>
            .
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            7. CONTACT
          </h2>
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
