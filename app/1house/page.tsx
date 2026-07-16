import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "1House — The Opportunity Realm",
  description:
    "An interactive streaming and community platform covering financial markets, business strategy, e-commerce, real estate, credit, culinary, and sports education.",
};

const LANES = [
  "Financial Markets",
  "Business Strategy",
  "E-Commerce / TikTok Shop",
  "Content / Branding",
  "Real Estate",
  "Credit / Wealth Education",
  "Culinary",
  "Sports Education",
];

const PRICING = [
  { price: "$99", period: "/month" },
  { price: "$199", period: "/month" },
];

const FAQ = [
  {
    q: "What topics can I learn?",
    a: "Financial markets, business strategy, e-commerce/TikTok Shop, content and branding, real estate, credit and wealth education, culinary, and sports education.",
  },
  {
    q: "How does it work?",
    a: "1House is an interactive streaming and community platform — live sessions, masterminds, and a network of creators and educators across every lane.",
  },
  {
    q: "How do I interact with creators and other members?",
    a: "Through live streams, community discussions, and events hosted directly on the platform.",
  },
  {
    q: "Where can I access 1House?",
    a: (
      <>
        The platform is accessible on mobile devices via the{" "}
        <a
          href="https://apps.apple.com/us/app/1house/id6754260060"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-electric-yellow"
        >
          App Store
        </a>{" "}
        and online.
      </>
    ),
  },
  {
    q: "How do I connect with the community?",
    a: (
      <>
        You can monitor updates, upcoming masterminds, and events by checking
        out the{" "}
        <a
          href="https://www.instagram.com/1houseg/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-electric-yellow"
        >
          1House Instagram
        </a>
        .
      </>
    ),
  },
];

const ACCENT = "#3ddc84";

export default function OneHousePage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center gap-14 bg-void-black px-4 py-24 text-center sm:px-12">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-white/10 sm:h-24 sm:w-24">
          <Image
            src="/images/1houselogo.jpeg"
            alt="1House"
            fill
            className="object-cover"
          />
        </div>
        <span
          className="font-body text-xs font-medium tracking-[0.3em]"
          style={{ color: ACCENT }}
        >
          THE OPPORTUNITY REALM
        </span>
        <h1 className="font-display text-4xl font-bold tracking-[0.08em] text-electric-white sm:text-6xl">
          1HOUSE
        </h1>
        <p className="max-w-xl font-body text-sm leading-relaxed text-electric-white/70 sm:text-base">
          An interactive streaming and community platform.
        </p>
      </div>

      <div className="w-full max-w-3xl">
        <h2 className="mb-5 font-display text-lg font-bold tracking-[0.15em] text-electric-white sm:text-xl">
          LANES
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {LANES.map((lane) => (
            <div
              key={lane}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-4 font-body text-xs text-electric-white/75 sm:text-sm"
            >
              {lane}
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-2xl">
        <h2 className="mb-5 font-display text-lg font-bold tracking-[0.15em] text-electric-white sm:text-xl">
          MEMBERSHIP
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PRICING.map((tier) => (
            <div
              key={tier.price}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-8"
            >
              <span className="font-display text-3xl font-bold text-electric-white">
                {tier.price}
              </span>
              <span className="font-body text-sm text-electric-white/60">
                {tier.period}
              </span>
            </div>
          ))}
        </div>
        <a
          href="https://subscribe.1houseglobal.com/moniang"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-full border px-8 py-3 font-body text-sm font-semibold tracking-[0.2em] transition-colors"
          style={{ borderColor: ACCENT, color: ACCENT }}
        >
          SUBSCRIBE →
        </a>
        <p className="mt-3 font-body text-xs text-electric-white/40">
          Pricing and terms subject to change — confirm current terms at
          checkout.
        </p>
      </div>

      <div className="w-full max-w-2xl">
        <h2 className="mb-5 font-display text-lg font-bold tracking-[0.15em] text-electric-white sm:text-xl">
          FAQ
        </h2>
        <div className="flex flex-col gap-4 text-left">
          {FAQ.map((item) => (
            <div key={item.q}>
              <p className="font-body text-sm font-semibold text-electric-white">
                {item.q}
              </p>
              <p className="mt-1 font-body text-sm text-electric-white/60">
                {item.a}
              </p>
            </div>
          ))}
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
