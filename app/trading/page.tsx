import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MØDE Trading — The Market Realm",
  description:
    "Mo Niang's personal Gold/XAUUSD trading journey — discipline, strategy, and market education. Not financial advice.",
};

const FOCUS_AREAS = [
  "Market education and analysis",
  "Price action and market structure",
  "Risk management",
  "Trading psychology and discipline",
  "Live learning and community",
  "Lessons and insights from experienced traders and high-level earners",
  "Documenting the journey from student to mastery",
];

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
    <div className="flex min-h-screen flex-1 flex-col items-center gap-14 bg-void-black px-4 py-24 text-center sm:px-12">
      <div className="flex flex-col items-center gap-3">
        <span
          className="font-body text-xs font-medium tracking-[0.3em]"
          style={{ color: ACCENT }}
        >
          THE MARKET DIMENSION
        </span>
        <h1 className="font-display text-4xl font-bold tracking-[0.08em] text-electric-white sm:text-6xl">
          MØDE TRADING
        </h1>
        <p className="font-display text-sm font-semibold tracking-[0.25em] text-electric-white/80 sm:text-base">
          LEARN WITH MO. GROW WITH THE COMMUNITY.
        </p>
      </div>

      <p className="max-w-2xl font-body text-sm leading-relaxed text-electric-white/70 sm:text-base">
        MØDE Trading documents Mo Niang&rsquo;s journey as a student of the
        markets while learning from experienced traders and high-earning
        entrepreneurs within his network. Rather than positioning himself as
        a financial advisor or promising results, Mo invites others to learn
        alongside him as he develops his skills, studies market structure,
        strengthens his discipline, and shares educational insights from his
        journey.
      </p>

      <blockquote className="max-w-xl rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-6 font-body text-sm italic leading-relaxed text-electric-white/85 sm:text-base">
        &ldquo;I&rsquo;m not here to pretend I know everything. I&rsquo;m a
        student of the game, learning from people operating at levels I
        aspire to reach. MØDE Trading is where I document that journey and
        invite others who are serious about learning to grow alongside
        me.&rdquo;
        <footer className="mt-3 font-body text-xs not-italic tracking-[0.2em] text-electric-white/50">
          — MO NIANG
        </footer>
      </blockquote>

      <div className="w-full max-w-2xl">
        <h2 className="mb-5 font-display text-lg font-bold tracking-[0.15em] text-electric-white sm:text-xl">
          GOLD (XAUUSD) — AREAS OF FOCUS
        </h2>
        <ul className="grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
          {FOCUS_AREAS.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 font-body text-xs text-electric-white/75 sm:text-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid w-full max-w-2xl grid-cols-2 gap-4">
        <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10">
          <Image
            src="/images/trading-chart-1.jpg"
            alt="MØDE Trading chart"
            fill
            sizes="(max-width: 640px) 45vw, 340px"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10">
          <Image
            src="/images/trading-chart-2.jpg"
            alt="MØDE Trading chart"
            fill
            sizes="(max-width: 640px) 45vw, 340px"
            className="object-cover"
          />
        </div>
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

      <div className="max-w-2xl rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 font-body text-xs leading-relaxed text-electric-white/50">
        MØDE Trading isn&rsquo;t a signals service and isn&rsquo;t
        personalized financial advice — it&rsquo;s a window into the
        process: the discipline, the study, the setups, and the mindset
        behind long-term consistency in the markets. Trading and investing
        involve risk, including the possible loss of capital. Past
        performance does not guarantee future results.
      </div>

      <p className="font-display text-sm font-semibold tracking-[0.35em] text-electric-white/70">
        LEARN. STUDY. EXECUTE. EVOLVE.
      </p>

      <Link
        href="/"
        className="font-body text-sm tracking-[0.2em] text-voltage-gold hover:text-electric-yellow"
      >
        ← BACK TO THE REALM
      </Link>
    </div>
  );
}
