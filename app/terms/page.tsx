import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "MØDE's terms of service governing use of enterm0de.com.",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center gap-10 bg-void-black px-4 py-24 text-center sm:px-12">
      <div className="flex flex-col items-center gap-2">
        <h1 className="font-display text-3xl font-bold tracking-[0.08em] text-electric-white sm:text-5xl">
          TERMS OF SERVICE
        </h1>
        <p className="font-body text-xs tracking-[0.2em] text-electric-white/40">
          LAST UPDATED: JULY 16, 2026
        </p>
      </div>

      <div className="max-w-2xl rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left font-body text-xs leading-relaxed text-electric-white/70">
        These terms are drafted and in effect, but have not yet been
        reviewed by an attorney. The mentorship refund window (Section 5)
        is also still being finalized. Treat this page as a working draft
        until both are resolved.
      </div>

      <div className="flex max-w-2xl flex-col gap-6 text-left font-body text-sm leading-relaxed text-electric-white/75 sm:text-base">
        <p>
          Welcome to enterm0de.com, operated by Enter Mode Holdings LLC. By
          accessing or using this site, you agree to these Terms of Service.
        </p>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1. OVERVIEW OF SERVICES
          </h2>
          <p className="mb-2 text-electric-white/70">
            MØDE operates as a multi-part ecosystem including:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-electric-white/70">
            <li>
              1House referral/partner content — MØDE is an independent
              affiliate partner of 1House and does not own or operate the
              1House platform
            </li>
            <li>
              MØDE Trading content and mentorship — educational and
              process-focused content related to Mo Niang&rsquo;s personal
              trading journey
            </li>
            <li>MØDE Performance (coming soon) — basketball training services</li>
            <li>
              MØDE Marketplace — two e-commerce stores: Senegal Marketplace
              (authentic Senegalese products, sourced directly from Senegal)
              and MØDE Collectives (authentic sneakers, streetwear, and
              soccer jerseys, coming soon)
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2. ELIGIBILITY
          </h2>
          <p className="text-electric-white/70">
            You must be at least 18 years old to purchase services,
            subscribe to mentorship, or make purchases on this site.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            3. NO FINANCIAL ADVICE
          </h2>
          <p className="text-electric-white/70">
            Nothing on this site, including MØDE Trading content and
            mentorship, constitutes personalized financial, investment, or
            trading advice. Trading involves substantial risk of loss. Past
            performance does not guarantee future results. You are solely
            responsible for your own trading and investment decisions.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            4. NO GUARANTEED RESULTS
          </h2>
          <p className="text-electric-white/70">
            MØDE does not guarantee any specific income, profit, business
            outcome, or level of success from mentorship, 1House
            participation, or any other service. Individual results vary
            based on effort, market conditions, and other factors outside
            our control.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            5. MENTORSHIP PROGRAM TERMS
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-electric-white/70">
            <li>
              Trading Mentorship is billed monthly and can be canceled at
              any time before the next billing cycle
            </li>
            <li>The one-time onboarding fee is non-refundable</li>
            <li>
              Mentorship access may be revoked for abusive behavior, sharing
              of private group content, or violation of these terms
            </li>
            <li className="italic text-electric-white/50">
              Refund policy specifics for the mentorship program are still
              being finalized and will be added here once decided.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            6. 1HOUSE REFERRAL DISCLOSURE
          </h2>
          <p className="text-electric-white/70">
            MØDE is an independent partner of 1House and may receive
            compensation when you subscribe to 1House through our referral
            link. MØDE does not control 1House&rsquo;s content, pricing,
            features, or availability, which may change at any time.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            7. INTELLECTUAL PROPERTY
          </h2>
          <p className="text-electric-white/70">
            All content on this site—including the MØDE name, logo, brand
            assets, and original written/video content—is the property of
            Enter Mode Holdings LLC and may not be reproduced without permission.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            8. LIMITATION OF LIABILITY
          </h2>
          <p className="text-electric-white/70">
            To the fullest extent permitted by law, Enter Mode Holdings LLC is
            not liable for any indirect, incidental, or consequential
            damages arising from your use of this site or any service
            offered through it.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            9. TERMINATION
          </h2>
          <p className="text-electric-white/70">
            We reserve the right to suspend or terminate access to any
            service for violation of these terms.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            10. GOVERNING LAW
          </h2>
          <p className="text-electric-white/70">
            These terms are governed by the laws of the State of Texas.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            11. CHANGES TO THESE TERMS
          </h2>
          <p className="text-electric-white/70">
            We may update these terms periodically. Continued use of the
            site constitutes acceptance of updated terms.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            12. CONTACT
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
