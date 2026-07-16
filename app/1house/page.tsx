import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "../components/motion/Reveal";
import TLink from "../components/motion/TLink";
import { CornerTag, GhostNumeral, VerticalDivider } from "../components/motion/RealmChrome";
import Lanes from "./Lanes";

export const metadata: Metadata = {
  title: "1House — The Opportunity Realm",
  description:
    "An interactive streaming and community platform covering financial markets, business strategy, e-commerce, real estate, credit, culinary, and sports education.",
};

const PRICING = [
  { price: "$99", period: "/month" },
  { price: "$199", period: "/month", popular: true },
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
    <div className="flex min-h-screen flex-1 flex-col bg-void-black">
      <Reveal
        as="section"
        y={0}
        className="relative flex min-h-[80vh] items-center overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 78% 30%, rgba(61,220,132,.14), transparent 60%), #050505",
        }}
      >
        <GhostNumeral text="01" color="rgba(61,220,132,0.05)" />
        <VerticalDivider color="rgba(61,220,132,0.5)" />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-4 px-6 py-24 text-left sm:px-[6vw]">
          <div className="h-[72px] w-[72px] overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/images/1houselogo.jpeg"
              alt="1House"
              width={144}
              height={144}
              className="h-full w-full object-cover"
            />
          </div>
          <span
            className="font-body text-xs font-medium tracking-[0.3em]"
            style={{ color: ACCENT }}
          >
            THE OPPORTUNITY REALM
          </span>
          <h1
            className="font-display font-bold leading-[0.95] tracking-[0.04em] text-electric-white"
            style={{ fontSize: "clamp(52px, 10vw, 130px)" }}
          >
            1HOUSE
          </h1>
          <p className="max-w-xl font-body text-[15px] leading-relaxed text-electric-white/75">
            An interactive streaming and community platform.
          </p>
        </div>

        <CornerTag text="01 / THE OPPORTUNITY REALM" />
      </Reveal>

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-16 px-4 py-20 text-center sm:px-[6vw] sm:py-24">
        <Reveal className="w-full max-w-3xl">
          <h2 className="mb-2 font-display text-lg font-bold tracking-[0.15em] text-electric-white">
            LANES
          </h2>
          <p className="mb-6 font-body text-xs text-electric-white/40">
            Tap a lane to spotlight it
          </p>
          <Lanes />
        </Reveal>

        <Reveal className="w-full max-w-2xl">
          <h2 className="mb-5 font-display text-lg font-bold tracking-[0.15em] text-electric-white">
            MEMBERSHIP
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PRICING.map((tier) => (
              <div
                key={tier.price}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-8"
              >
                {tier.popular && (
                  <span className="absolute -top-[11px] left-1/2 -translate-x-1/2 rounded-full bg-electric-white/90 px-3 py-1 font-display text-[10px] font-bold tracking-[0.15em] text-void-black">
                    MOST POPULAR
                  </span>
                )}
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
        </Reveal>

        <Reveal className="w-full max-w-2xl text-left">
          <h2 className="mb-5 text-center font-display text-lg font-bold tracking-[0.15em] text-electric-white">
            FAQ
          </h2>
          <div className="flex flex-col gap-4">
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
        </Reveal>

        <TLink
          href="/"
          className="font-body text-sm tracking-[0.2em] text-voltage-gold hover:text-electric-yellow"
        >
          ← BACK TO THE REALM
        </TLink>
      </div>
    </div>
  );
}
