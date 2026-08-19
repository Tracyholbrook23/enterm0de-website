import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "MØDE's privacy policy — how we collect, use, and protect your information.",
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center gap-10 bg-void-black px-4 py-24 text-center sm:px-12">
      <div className="flex flex-col items-center gap-2">
        <h1 className="font-display text-3xl font-bold tracking-[0.08em] text-electric-white sm:text-5xl">
          PRIVACY POLICY
        </h1>
        <p className="font-body text-xs tracking-[0.2em] text-electric-white/40">
          LAST UPDATED: JULY 16, 2026
        </p>
      </div>

      <div className="max-w-2xl rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left font-body text-xs leading-relaxed text-electric-white/70">
        This policy is drafted and in effect, but has not yet been reviewed
        by an attorney. Given MØDE&rsquo;s affiliate income, e-commerce, and
        trading content, a professional legal review is recommended before
        this is treated as final.
      </div>

      <div className="flex max-w-2xl flex-col gap-6 text-left font-body text-sm leading-relaxed text-electric-white/75 sm:text-base">
        <p>
          MØDE, operated by Enter Mode Holdings LLC, runs enterm0de.com. This Privacy Policy explains what
          information we collect, how we use it, and your rights regarding
          that information.
        </p>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            1. INFORMATION WE COLLECT
          </h2>
          <p className="mb-2 font-semibold text-electric-white/85">
            Information you provide directly:
          </p>
          <ul className="mb-3 list-disc space-y-1 pl-5 text-electric-white/70">
            <li>
              Name, email, and phone number (contact forms, mentorship
              applications, newsletter signup)
            </li>
            <li>
              Payment information (processed securely by Stripe — we do not
              store your full card details)
            </li>
            <li>
              Trading journal submissions and communications (Trading
              Mentorship members)
            </li>
            <li>Shipping and order information (MØDE Marketplace — Senegal Marketplace, and MØDE Collectives once live)</li>
          </ul>
          <p className="mb-2 font-semibold text-electric-white/85">
            Information collected automatically:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-electric-white/70">
            <li>Device and browser information</li>
            <li>
              Pages visited, time on site, referral source (via Google
              Analytics, Meta Pixel)
            </li>
            <li>Cookies (see our separate Cookie Policy)</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            2. HOW WE USE YOUR INFORMATION
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-electric-white/70">
            <li>To provide and manage services (mentorship, orders, bookings)</li>
            <li>
              To communicate with you (confirmations, updates, newsletters —
              you can opt out anytime)
            </li>
            <li>To process payments securely through third-party processors</li>
            <li>To improve the website and understand how it&rsquo;s used</li>
            <li>To comply with legal obligations</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            3. THIRD-PARTY SERVICES WE USE
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-electric-white/70">
            <li>Stripe — payment processing</li>
            <li>Shopify — MØDE Marketplace stores (Senegal Marketplace, live; MØDE Collectives, once live)</li>
            <li>Klaviyo — email marketing</li>
            <li>Google Analytics / Meta Pixel — site analytics and advertising</li>
            <li>Calendly — booking</li>
            <li>
              1House — if you click through our referral link, you leave
              enterm0de.com and become subject to 1House&rsquo;s own privacy
              policy, which we do not control
            </li>
          </ul>
          <p className="mt-2 text-electric-white/70">
            We do not sell your personal information to third parties.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            4. YOUR RIGHTS
          </h2>
          <p className="text-electric-white/70">
            Depending on your location, you may have the right to access,
            correct, or delete your personal information, and to opt out of
            marketing communications. Contact us at{" "}
            <a
              href="mailto:connect@enterm0de.com"
              className="text-voltage-gold hover:text-electric-yellow"
            >
              connect@enterm0de.com
            </a>{" "}
            to exercise these rights.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            5. DATA SECURITY
          </h2>
          <p className="text-electric-white/70">
            We use industry-standard measures to protect your information,
            but no method of transmission over the internet is 100% secure.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            6. CHILDREN&rsquo;S PRIVACY
          </h2>
          <p className="text-electric-white/70">
            This site is not directed at children under 13, and we do not
            knowingly collect information from children under 13.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            7. CHANGES TO THIS POLICY
          </h2>
          <p className="text-electric-white/70">
            We may update this policy periodically. Continued use of the
            site after changes constitutes acceptance of the updated policy.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            8. CONTACT
          </h2>
          <p className="text-electric-white/70">
            Questions about this policy:{" "}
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
