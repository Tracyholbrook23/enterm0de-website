import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "../components/motion/Reveal";
import TLink from "../components/motion/TLink";
import StaggerText from "../components/motion/StaggerText";
import Accordion from "../components/motion/Accordion";
import Lanes from "./Lanes";
import MarketsTicker from "./MarketsTicker";

export const metadata: Metadata = {
  title: "1House — The Opportunity Realm",
  description:
    "An interactive streaming and community platform covering financial markets, business strategy, e-commerce, real estate, credit, culinary, and sports education.",
};

const SUBSCRIBE_URL = "https://subscribe.1houseglobal.com/moniang";

const LANE_NAMES = [
  "FINANCIAL MARKETS",
  "BUSINESS STRATEGY",
  "E-COMMERCE",
  "CONTENT / BRANDING",
  "REAL ESTATE",
  "CREDIT / WEALTH",
  "CULINARY",
  "SPORTS EDUCATION",
];

const SAFEHOUSE_FEATURES = [
  "Host live sessions, workshops, Q&As, and community discussions",
  "Teach virtually any topic — trading, basketball, business, fitness, beauty, cooking, creative arts",
  "Stream practices, coaching sessions, and live events",
  "Track audience engagement and channel growth with built-in analytics",
  "Earn Keys from eligible monetized sessions (1 Key = $1 in-platform)",
  "Gate sessions with quizzes or entry requirements where supported",
  "Unlock creator badges and channel features as your audience grows",
];

const MODE_SAFEHOUSE_TOPICS = [
  "Gold (XAUUSD) education",
  "Live market breakdowns",
  "Business strategy",
  "Mindset & discipline",
  "Community Q&A",
  "Basketball & performance",
  "Behind-the-scenes MØDE",
];

const STREAMS = [
  {
    title: "Huddle Up",
    url: "https://www.1house.tv/safe/huddle-up-m0de",
    image: "/images/huddle-up-flyer.jpg",
    days: ["MON", "TUE", "THU"],
    time: "8PM CST",
    description:
      "Reacting to NBA and college games and highlights while giving trade ideas and talking about the hottest hoops topics. Pull up and join the conversation live.",
    topics: ["NBA highlights", "College games", "Trade ideas", "Hottest hoops topics"],
  },
];

const PRICING = [
  {
    price: "$99",
    period: "/month",
    label: "MEMBER",
    features: [
      "Join any live session, plus every group chat",
      "Full education access — every lane, every topic",
      "Community access + partner program",
    ],
  },
  {
    price: "$199",
    period: "/first month",
    note: "then $165/month",
    label: "PARTNER",
    popular: true,
    features: [
      "Everything in Member, plus:",
      "AI trading tools & scanners",
      "Your own stream channel on SafeHouse",
      "Monetize streams with keys, Q&As & gated access",
      "Expanded partner program & deals",
    ],
  },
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
    <div className="flex min-h-screen flex-1 flex-col">
      {/* HERO — full 100vh, vertically centered, full-bleed photo */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/images/lane-financial-markets.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,5,5,.35) 0%, rgba(5,5,5,.55) 55%, #050505 96%), linear-gradient(90deg, rgba(5,5,5,.75) 0%, rgba(5,5,5,.15) 55%)",
          }}
        />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col justify-center px-6 pb-16 sm:px-[6vw]">
          <div className="mb-3.5 flex items-center gap-3.5">
            <div className="h-9 w-9 overflow-hidden rounded-[9px] border border-white/15">
              <Image
                src="/images/1houselogo.jpeg"
                alt="1House"
                width={72}
                height={72}
                className="h-full w-full object-cover"
              />
            </div>
            <span
              className="font-display text-xs font-semibold tracking-[0.35em]"
              style={{ color: ACCENT }}
            >
              THE OPPORTUNITY REALM
            </span>
          </div>

          <h1
            className="font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(56px, 14vw, 190px)", lineHeight: 0.88 }}
          >
            <StaggerText lines={["1HOUSE"]} letterDelay={0.06} />
          </h1>

          <p className="mt-4 max-w-[520px] font-body text-[15px] leading-relaxed text-electric-white/80">
            An interactive streaming and community platform — live sessions,
            masterminds, and a network of creators and educators across every
            lane.
          </p>

          <div className="mt-[26px] flex flex-wrap items-center gap-4">
            <a
              href="#lanes"
              className="rounded-full px-[30px] py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              EXPLORE THE LANES ↓
            </a>
            <a
              href="#membership"
              className="rounded-full border border-white/25 px-[30px] py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] text-electric-white transition-colors hover:border-white/60"
            >
              SEE MEMBERSHIP
            </a>
            <a
              href="#streams"
              className="rounded-full border border-white/25 px-[30px] py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] text-electric-white transition-colors hover:border-white/60"
            >
              WATCH LIVE
            </a>
          </div>
        </div>

        {/* ticker */}
        <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-white/10 py-4">
          <div
            className="flex w-max gap-12"
            style={{ animation: "marquee-scroll 26s linear infinite" }}
          >
            {[0, 1].map((i) => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-[13px] tracking-[0.3em] text-electric-white/35"
              >
                {LANE_NAMES.join(" • ")} •
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* MARKETS AT A GLANCE — live TradingView ticker tape */}
      <div className="border-y border-white/10 bg-white/[0.02] py-3">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 sm:px-[6vw]">
          <span
            className="font-display text-[10px] font-semibold tracking-[0.3em] text-electric-white/40"
          >
            MARKETS AT A GLANCE
          </span>
          <MarketsTicker />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-24 px-4 py-24 text-center sm:px-[6vw] sm:py-[120px]">
        {/* LANES */}
        <Reveal id="lanes" className="w-full scroll-mt-24 text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            02 / LANES
          </span>
          <h2
            className="mt-2.5 max-w-[820px] font-display font-bold leading-[1.02] text-electric-white"
            style={{ fontSize: "clamp(32px, 5.5vw, 58px)" }}
          >
            Eight lanes. Pick where you start.
          </h2>
          <p className="mt-2.5 font-body text-sm text-electric-white/45">
            Tap a lane to see what it covers.
          </p>
          <div className="mt-11">
            <Lanes />
          </div>
        </Reveal>

        {/* SAFEHOUSE */}
        <Reveal className="grid w-full grid-cols-1 items-start gap-14 text-left lg:grid-cols-2">
          <div className="relative h-[320px] overflow-hidden rounded-2xl sm:h-[420px] lg:sticky lg:top-28 lg:self-start">
            <Image
              src="/images/lane-content-branding.jpg"
              alt="SafeHouse creator streaming"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <span
              className="font-display text-xs font-semibold tracking-[0.35em]"
              style={{ color: ACCENT }}
            >
              03 / SAFEHOUSE
            </span>
            <h2
              className="mt-2.5 font-display font-bold leading-[1.05] text-electric-white"
              style={{ fontSize: "clamp(30px, 4.5vw, 46px)" }}
            >
              Build a community.
              <br />
              Stream your knowledge.
            </h2>
            <p className="mb-7 mt-5 font-body text-[15px] leading-[1.75] text-electric-white/70">
              SafeHouse is the live community platform inside the 1House
              ecosystem — where creators, entrepreneurs, educators, and
              athletes host their own interactive channels. More than a video
              call, it&apos;s built to help you grow an audience, engage
              members, and monetize your expertise through live experiences.
            </p>

            <div className="mb-3.5 font-display text-[13px] font-bold tracking-[0.1em] text-electric-white">
              WHAT YOU CAN DO
            </div>
            <div className="mb-9 flex flex-col gap-3">
              {SAFEHOUSE_FEATURES.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full border text-[11px]"
                    style={{ borderColor: ACCENT, color: ACCENT }}
                  >
                    ✓
                  </span>
                  <span className="font-body text-sm leading-relaxed text-electric-white/75">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-[14px] border border-white/15 bg-void-black/60 p-6 backdrop-blur-sm">
              <div className="mb-1.5 font-display text-[15px] font-bold text-electric-white">
                MØDE SafeHouse
              </div>
              <p className="mb-3.5 font-body text-[13px] text-electric-white/70">
                As a 1House Partner, MØDE runs its own SafeHouse channel
                covering:
              </p>
              <div className="flex flex-wrap gap-2">
                {MODE_SAFEHOUSE_TOPICS.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 font-display text-xs font-medium tracking-[0.03em] text-electric-white"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-5 font-body text-xs leading-relaxed text-electric-white/45">
              Qualifying creators can also join the 1House Partner Program —
              additional ways to earn through subscriptions, referrals, and
              incentives, per the platform&apos;s compensation policies. New
              members may see promotional offers, like limited-time free
              trials, depending on current 1House promotions and eligibility.
            </p>
          </div>
        </Reveal>

        {/* STREAMS */}
        <Reveal id="streams" className="w-full scroll-mt-24 text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            04 / STREAMS
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(32px, 5.5vw, 58px)" }}
          >
            Catch MØDE live.
          </h2>
          <p className="mt-2.5 font-body text-sm text-electric-white/45">
            Live on SafeHouse, powered by 1HOUSE.TV.
          </p>

          <div className="mt-11 flex flex-col gap-8">
            {STREAMS.map((stream) => (
              <div
                key={stream.url}
                className="overflow-hidden rounded-[20px] border border-white/15 bg-white/[0.02]"
              >
                <a
                  href={stream.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[1175/783] w-full overflow-hidden"
                >
                  <Image
                    src={stream.image}
                    alt={`${stream.title} stream flyer`}
                    fill
                    sizes="(max-width: 1200px) 100vw, 1100px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </a>
                <div className="grid grid-cols-1 gap-6 p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <span
                        className="h-2 w-2 animate-pulse rounded-full"
                        style={{ background: ACCENT }}
                      />
                      <span
                        className="font-display text-[11px] font-semibold tracking-[0.3em]"
                        style={{ color: ACCENT }}
                      >
                        WEEKLY LIVE STREAM
                      </span>
                    </div>
                    <h3
                      className="font-display font-bold leading-none text-electric-white"
                      style={{ fontSize: "clamp(34px, 5vw, 52px)" }}
                    >
                      {stream.title}
                    </h3>
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {stream.days.map((day) => (
                        <span
                          key={day}
                          className="rounded-full border border-white/20 px-3 py-1 font-display text-xs font-semibold tracking-[0.15em] text-electric-white"
                        >
                          {day}
                        </span>
                      ))}
                      <span
                        className="ml-1 font-display text-lg font-bold tracking-[0.05em]"
                        style={{ color: ACCENT }}
                      >
                        {stream.time}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="font-body text-[15px] leading-[1.7] text-electric-white/70">
                      {stream.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {stream.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 font-display text-xs font-medium tracking-[0.03em] text-electric-white"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                    <a
                      href={stream.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 block w-full rounded-full px-[30px] py-3.5 text-center font-display text-[13px] font-semibold tracking-[0.2em] transition-colors hover:bg-electric-white sm:inline-block sm:w-auto"
                      style={{ background: ACCENT, color: "#050505" }}
                    >
                      JOIN THE STREAM →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* MEMBERSHIP */}
        <Reveal id="membership" className="w-full scroll-mt-24 text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            05 / MEMBERSHIP
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(32px, 5.5vw, 58px)" }}
          >
            Pick your access.
          </h2>

          <div className="mt-11 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PRICING.map((tier) => (
              <a
                key={tier.price}
                href={SUBSCRIBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block rounded-[20px] border px-8 py-11 transition-transform duration-300 hover:-translate-y-1 sm:px-11"
                style={{
                  borderColor: tier.popular ? ACCENT : "rgba(255,255,255,.14)",
                  background: tier.popular
                    ? "linear-gradient(160deg, rgba(61,220,132,.07), rgba(61,220,132,0))"
                    : "linear-gradient(160deg, rgba(255,255,255,.035), rgba(255,255,255,0))",
                }}
              >
                {tier.popular && (
                  <span className="absolute -top-3.5 left-11 rounded-full bg-electric-white px-4 py-[7px] font-display text-[11px] font-bold tracking-[0.15em] text-void-black">
                    MOST POPULAR
                  </span>
                )}
                <div
                  className="mb-[18px] font-display text-xs font-semibold tracking-[0.25em]"
                  style={{ color: tier.popular ? ACCENT : "rgba(245,245,245,.4)" }}
                >
                  {tier.label}
                </div>
                <div className="font-display text-[52px] font-bold leading-none text-electric-white sm:text-[64px]">
                  {tier.price}
                  <span className="font-body text-base font-medium text-electric-white/50">
                    {tier.period}
                  </span>
                </div>
                {tier.note && (
                  <div className="mt-1.5 font-body text-[13px] text-electric-white/45">
                    {tier.note}
                  </div>
                )}
                <div
                  className="my-[26px] h-px"
                  style={{
                    background: tier.popular
                      ? "rgba(61,220,132,.25)"
                      : "rgba(255,255,255,.12)",
                  }}
                />
                <div className="mb-9 flex flex-col gap-4">
                  {tier.features.map((feature, fi) =>
                    tier.popular && fi === 0 ? (
                      <p
                        key={feature}
                        className="m-0 font-body text-[14.5px] font-semibold text-electric-white/85"
                      >
                        {feature}
                      </p>
                    ) : (
                      <div key={feature} className="flex items-start gap-3">
                        <span
                          className="mt-[3px] flex h-4 w-4 flex-none items-center justify-center rounded-full border text-[9px]"
                          style={{
                            borderColor: tier.popular
                              ? ACCENT
                              : "rgba(245,245,245,.35)",
                            color: tier.popular ? ACCENT : "rgba(245,245,245,.6)",
                          }}
                        >
                          ✓
                        </span>
                        <p className="m-0 font-body text-[14.5px] leading-[1.55] text-electric-white/70">
                          {feature}
                        </p>
                      </div>
                    ),
                  )}
                </div>
                <span
                  className="inline-block border-b pb-1.5 font-display text-[13px] font-bold tracking-[0.18em] group-hover:opacity-80"
                  style={{
                    color: tier.popular ? ACCENT : "#f5f5f5",
                    borderColor: tier.popular
                      ? "rgba(61,220,132,.5)"
                      : "rgba(245,245,245,.3)",
                  }}
                >
                  SUBSCRIBE →
                </span>
              </a>
            ))}
          </div>
          <p className="mt-6 font-body text-xs text-electric-white/35">
            $199 is a first-month rate — renews at $165/month after. Pricing
            and terms subject to change; confirm current terms at checkout.
          </p>
        </Reveal>

        {/* FAQ */}
        <Reveal className="w-full max-w-[900px] text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            06 / FAQ
          </span>
          <h2
            className="mb-9 mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(30px, 5vw, 48px)" }}
          >
            Questions, answered.
          </h2>
          <Accordion items={FAQ} />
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
