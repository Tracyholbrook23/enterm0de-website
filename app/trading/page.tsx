import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "../components/motion/Reveal";
import TLink from "../components/motion/TLink";
import { CornerTag, VerticalDivider } from "../components/motion/RealmChrome";
import FocusAreas from "./FocusAreas";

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
    <div className="flex min-h-screen flex-1 flex-col bg-void-black">
      <Reveal
        as="section"
        y={0}
        className="relative flex min-h-[88vh] items-end overflow-hidden"
      >
        <Image
          src="/images/trading-chart-1.jpg"
          alt="MØDE Trading chart"
          fill
          sizes="100vw"
          priority
          className="absolute inset-0 object-cover"
          style={{ filter: "saturate(.7) brightness(.45)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, #050505 8%, rgba(5,5,5,.6) 45%, rgba(5,5,5,.2) 75%), linear-gradient(90deg, rgba(5,5,5,.8) 0%, transparent 55%)",
          }}
        />
        <VerticalDivider color="rgba(34,211,238,0.55)" side="right" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 text-left sm:px-[6vw] sm:pb-[72px]">
          <span
            className="font-body text-xs font-medium tracking-[0.3em]"
            style={{ color: ACCENT }}
          >
            THE MARKET DIMENSION
          </span>
          <h1
            className="mt-3 font-display font-bold leading-[0.95] tracking-[0.03em] text-electric-white"
            style={{ fontSize: "clamp(48px, 10vw, 130px)" }}
          >
            MØDE
            <br />
            TRADING
          </h1>
          <p
            className="mt-5 font-display font-semibold tracking-[0.25em] text-electric-white/85"
            style={{ fontSize: "clamp(13px, 1.8vw, 17px)" }}
          >
            LEARN WITH MO. GROW WITH THE COMMUNITY.
          </p>
        </div>

        <CornerTag text="02 / THE MARKET REALM" />
      </Reveal>

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-16 px-4 py-20 text-center sm:px-[6vw] sm:py-24">
        <div className="flex w-full flex-wrap items-stretch gap-7">
          <Reveal className="flex-1" style={{ flexBasis: 380 }}>
            <p className="text-left font-body text-[15px] leading-relaxed text-electric-white/70">
              MØDE Trading documents Mo Niang&rsquo;s journey as a student of
              the markets while learning from experienced traders and
              high-earning entrepreneurs within his network. Rather than
              positioning himself as a financial advisor or promising
              results, Mo invites others to learn alongside him as he
              develops his skills, studies market structure, strengthens his
              discipline, and shares educational insights from his journey.
            </p>
          </Reveal>

          <Reveal
            as="blockquote"
            className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-6 text-left font-body text-sm italic leading-relaxed text-electric-white/85"
            style={{ flexBasis: 300, margin: 0 }}
          >
            &ldquo;I&rsquo;m not here to pretend I know everything. I&rsquo;m
            a student of the game, learning from people operating at levels I
            aspire to reach. MØDE Trading is where I document that journey
            and invite others who are serious about learning to grow
            alongside me.&rdquo;
            <footer className="mt-3 font-body text-xs not-italic tracking-[0.2em] text-electric-white/50">
              — MO NIANG
            </footer>
          </Reveal>
        </div>

        <Reveal className="w-full max-w-2xl">
          <h2 className="mb-5 font-display text-lg font-bold tracking-[0.12em] text-electric-white">
            GOLD (XAUUSD) — AREAS OF FOCUS
          </h2>
          <FocusAreas />
        </Reveal>

        <Reveal
          className="grid w-full max-w-2xl gap-[18px]"
          style={{ gridTemplateColumns: "1.3fr 1fr" }}
        >
          <div
            className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10"
            style={{ transform: "rotate(-1deg)", boxShadow: "0 30px 55px -25px rgba(0,0,0,0.6)" }}
          >
            <Image
              src="/images/trading-chart-1.jpg"
              alt="MØDE Trading chart"
              fill
              sizes="(max-width: 640px) 55vw, 340px"
              className="object-cover"
            />
          </div>
          <div
            className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10"
            style={{ transform: "rotate(1.3deg)", boxShadow: "0 20px 45px -20px rgba(0,0,0,0.55)" }}
          >
            <Image
              src="/images/trading-chart-2.jpg"
              alt="MØDE Trading chart"
              fill
              sizes="(max-width: 640px) 45vw, 280px"
              className="object-cover"
            />
          </div>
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
