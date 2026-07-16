import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How MØDE uses cookies and similar technologies on enterm0de.com.",
};

export default function CookiesPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center gap-10 bg-void-black px-4 py-24 text-center sm:px-12">
      <div className="flex flex-col items-center gap-2">
        <h1 className="font-display text-3xl font-bold tracking-[0.08em] text-electric-white sm:text-5xl">
          COOKIE POLICY
        </h1>
        <p className="font-body text-xs tracking-[0.2em] text-electric-white/40">
          LAST UPDATED: JULY 16, 2026
        </p>
      </div>

      <div className="max-w-2xl rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left font-body text-xs leading-relaxed text-electric-white/70">
        This policy is drafted and in effect, but has not yet been reviewed
        by an attorney.
      </div>

      <div className="flex max-w-2xl flex-col gap-6 text-left font-body text-sm leading-relaxed text-electric-white/75 sm:text-base">
        <p>
          This site uses cookies and similar technologies to improve your
          experience, analyze site traffic, and support advertising.
        </p>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            TYPES OF COOKIES WE USE
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-electric-white/70">
            <li>
              <span className="font-semibold text-electric-white/85">
                Necessary cookies
              </span>{" "}
              — required for basic site function (e.g., shopping cart, login
              sessions). Cannot be disabled.
            </li>
            <li>
              <span className="font-semibold text-electric-white/85">
                Analytics cookies
              </span>{" "}
              — Google Analytics, used to understand how visitors use the
              site so we can improve it.
            </li>
            <li>
              <span className="font-semibold text-electric-white/85">
                Marketing/advertising cookies
              </span>{" "}
              — Meta Pixel, used to measure ad performance and show
              relevant ads on social platforms.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            MANAGING COOKIES
          </h2>
          <p className="text-electric-white/70">
            You can control or disable cookies through your browser
            settings. Disabling certain cookies may affect site
            functionality. If you&rsquo;re in a region requiring cookie
            consent (e.g., EU/UK), a consent banner will appear on first
            visit allowing you to accept or manage preferences.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            THIRD-PARTY COOKIES
          </h2>
          <p className="text-electric-white/70">
            Some third-party services we use (Stripe, Shopify, Klaviyo) may
            set their own cookies, governed by their respective privacy
            policies.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            CONTACT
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
