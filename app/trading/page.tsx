import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "../components/motion/Reveal";
import TLink from "../components/motion/TLink";
import StaggerText from "../components/motion/StaggerText";
import Accordion from "../components/motion/Accordion";
import { CornerTag } from "../components/motion/RealmChrome";
import FocusAreas from "./FocusAreas";
import TradingGallery from "./TradingGallery";
import MarketOverview from "./MarketOverview";
import ChooseYourPath from "./ChooseYourPath";

export const metadata: Metadata = {
  title: "MØDE Trading — The Market Realm",
  description:
    "Mo Niang's personal Gold/XAUUSD trading journey — discipline, strategy, and market education. Not financial advice.",
};

const FAQ = [
  {
    q: "Is this financial advice?",
    a: "No. This is Mo's personal trading journey and commentary, shared for educational/informational purposes only — not personalized financial advice.",
  },
  {
    q: "What does Mo trade?",
    a: "Primarily Gold/XAUUSD.",
  },
  {
    q: "Can I copy Mo's trades?",
    a: "No. Trading involves risk, including possible loss of capital. Individual outcomes vary and past performance doesn't guarantee future results.",
  },
  {
    q: "Is this different from 1House's trading rooms?",
    a: "Yes — this is Mo's personal trading content. 1House's broader trading education (forex, futures, options, stocks) is a separate, wider ecosystem you can access through the 1House Gateway.",
  },
];

const ACCENT = "#22d3ee";

export default function TradingPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col">
      {/* HERO — full 100vh, vertically centered, full-bleed photo */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/images/trading-chart-1.jpg"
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
          <span
            className="mb-3.5 font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            THE MARKET DIMENSION
          </span>

          <h1
            className="font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(52px, 12vw, 170px)", lineHeight: 0.88 }}
          >
            <StaggerText
              lines={["MØDE", "TRADING"]}
              letterDelay={0.06}
              intensity="bold"
            />
          </h1>

          <p
            className="mt-[18px] max-w-[520px] font-display font-semibold tracking-[0.2em] text-electric-white/85"
            style={{ fontSize: "15px" }}
          >
            LEARN WITH MO. GROW WITH THE COMMUNITY.
          </p>

          <div className="mt-[30px] flex flex-wrap items-center gap-4">
            <a
              href="#focus"
              className="rounded-full px-[30px] py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              AREAS OF FOCUS ↓
            </a>
            <a
              href="#faq-trading"
              className="rounded-full border border-white/25 px-[30px] py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] text-electric-white transition-colors hover:border-white/60"
            >
              READ THE FAQ
            </a>
          </div>
        </div>

        <CornerTag text="02 / THE MARKET REALM" />
      </section>

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-24 px-4 py-24 text-center sm:px-[6vw] sm:py-[120px]">
        {/* INTRO + QUOTE */}
        <Reveal className="grid w-full grid-cols-1 items-start gap-8 text-left lg:grid-cols-2">
          <div>
            <span
              className="font-display text-xs font-semibold tracking-[0.35em]"
              style={{ color: ACCENT }}
            >
              01 / THE JOURNEY
            </span>
            <p className="mt-4 font-body text-base leading-[1.75] text-electric-white/75">
              MØDE Trading documents Mo Niang&rsquo;s journey as a student of
              the markets while learning from experienced traders and
              high-earning entrepreneurs within his network. Rather than
              positioning himself as a financial advisor or promising
              results, Mo invites others to learn alongside him as he
              develops his skills, studies market structure, strengthens his
              discipline, and shares educational insights from his journey.
            </p>
          </div>
          <blockquote
            className="py-2 pl-7"
            style={{ borderLeft: `2px solid ${ACCENT}` }}
          >
            <p className="m-0 font-body text-[19px] italic leading-[1.55] text-electric-white/90">
              &ldquo;I&rsquo;m not here to pretend I know everything. I&rsquo;m
              a student of the game, learning from people operating at levels
              I aspire to reach. MØDE Trading is where I document that
              journey and invite others who are serious about learning to
              grow alongside me.&rdquo;
            </p>
            <footer className="mt-[18px] font-display text-xs not-italic tracking-[0.2em] text-electric-white/50">
              — MO NIANG
            </footer>
          </blockquote>
        </Reveal>

        {/* LIVE WEEKLY SESSIONS CTA */}
        <Reveal className="w-full text-left">
          <div className="flex flex-col items-start gap-6 rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <div>
              <span
                className="font-display text-xs font-semibold tracking-[0.35em]"
                style={{ color: ACCENT }}
              >
                LIVE EVERY MON &amp; WED &middot; 5PM CST
              </span>
              <h2
                className="mt-2.5 font-display font-bold text-electric-white"
                style={{ fontSize: "clamp(26px, 4vw, 40px)" }}
              >
                Pull up. Trade live. Link up with Mo.
              </h2>
              <p className="mt-3 max-w-[560px] font-body text-base leading-[1.7] text-electric-white/70">
                Mo and PULLUPBOIIZ go live twice a week for real-time trading
                sessions &mdash; real setups, real questions, real community.
                Lock in your spot before it fills up.
              </p>
            </div>
            <a
              href="https://hoop-session-lock.emergent.host/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 rounded-full px-[30px] py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              RSVP FOR THE SESSION →
            </a>
          </div>
        </Reveal>

        {/* THE EDGE — OLYMPUS AI SCANNER */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            02 / THE EDGE
          </span>
          <h2
            className="mb-6 mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(30px, 5vw, 52px)" }}
          >
            Trading Gold with Olympus.
          </h2>
          <p className="max-w-[720px] font-body text-base leading-[1.75] text-electric-white/75">
            To support his own Gold (XAUUSD) trading, Mo uses{" "}
            <span className="font-semibold text-electric-white">Olympus</span>
            , an AI-powered scanning tool built specifically for the gold
            market. Olympus was developed by{" "}
            <span className="font-semibold text-electric-white">
              Richard Hall
            </span>
            , a mentor of Mo&rsquo;s — an 8-figure-plus earner and the only
            day trader recognized by a sitting U.S. Congressman for his work
            in financial literacy education.
          </p>
          <p className="mt-3 max-w-[720px] font-body text-sm text-electric-white/50">
            Olympus access is unlocked through the 1House Partner plan.
          </p>
          <a
            href="https://subscribe.1houseglobal.com/moniang"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-full px-[30px] py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] transition-colors hover:bg-electric-white"
            style={{ background: ACCENT, color: "#050505" }}
          >
            LEARN OLYMPUS WITH MØDE →
          </a>
        </Reveal>

        {/* CHOOSE YOUR PATH */}
        <Reveal id="path" className="w-full scroll-mt-24 text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            03 / CHOOSE YOUR PATH
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(30px, 5vw, 52px)" }}
          >
            Enter free. Learn. Connect. Level up.
          </h2>
          <p className="mt-3 font-body text-[15px] text-electric-white/60">
            Follow these steps to get plugged in.
          </p>
          <div className="mb-9 mt-9">
            <ChooseYourPath />
          </div>
        </Reveal>

        {/* FOCUS AREAS */}
        <Reveal id="focus" className="w-full scroll-mt-24 text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            04 / FOCUS
          </span>
          <h2
            className="mb-9 mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(30px, 5vw, 52px)" }}
          >
            Gold (XAUUSD) — Areas of Focus
          </h2>
          <FocusAreas />
        </Reveal>

        {/* LIVE MARKETS */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            05 / LIVE MARKETS
          </span>
          <h2
            className="mb-6 mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(30px, 5vw, 52px)" }}
          >
            Real prices, live.
          </h2>
          <MarketOverview />
        </Reveal>

        {/* GALLERY */}
        <Reveal className="flex w-full justify-center">
          <TradingGallery />
        </Reveal>

        {/* FAQ */}
        <Reveal id="faq-trading" className="w-full max-w-[900px] scroll-mt-24 text-left">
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

        {/* DISCLAIMER + CLOSING */}
        <Reveal className="max-w-xl">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 text-left font-body text-xs leading-relaxed text-electric-white/50">
            MØDE Trading isn&rsquo;t a signals service and isn&rsquo;t
            personalized financial advice — it&rsquo;s a window into the
            process: the discipline, the study, the setups, and the mindset
            behind long-term consistency in the markets. Trading and
            investing involve risk, including the possible loss of capital.
            Past performance does not guarantee future results.
          </div>
          <p className="mt-6 font-display text-sm font-semibold tracking-[0.35em] text-electric-white/70">
            LEARN. STUDY. EXECUTE. EVOLVE.
          </p>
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
