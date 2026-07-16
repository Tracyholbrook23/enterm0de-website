import Image from "next/image";
import Link from "next/link";
import ElectricField from "./components/ElectricField";
import IntroSequence from "./components/IntroSequence";

type Dimension = {
  name: string;
  tagline: string;
  href: string;
  locked: boolean;
  accent: string;
};

const dimensions: Dimension[] = [
  {
    name: "1HOUSE",
    tagline: "The Opportunity Realm",
    href: "/1house",
    locked: false,
    accent: "#3ddc84",
  },
  {
    name: "TRADING",
    tagline: "The Market Realm",
    href: "/trading",
    locked: false,
    accent: "#22d3ee",
  },
  {
    name: "BASKETBALL TRAINING",
    tagline: "Train. Perform. Dominate.",
    href: "/basketball-training",
    locked: false,
    accent: "#a78bfa",
  },
  {
    name: "MØDE PERFORMANCE",
    tagline: "The Performance Realm",
    href: "#",
    locked: true,
    accent: "#f5a623",
  },
  {
    name: "SENEGAL MARKETPLACE",
    tagline: "The Culture Realm",
    href: "#",
    locked: true,
    accent: "#e6483c",
  },
];

export default function Home() {
  return (
    <IntroSequence>
    <div className="relative flex min-h-screen flex-1 flex-col overflow-hidden bg-void-black">
      <ElectricField />
      <div className="chrome-grain pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void-black/30 via-transparent to-void-black" />

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8 px-4 py-14 text-center sm:gap-10 sm:px-12 sm:py-20">
        <Image
          src="/images/mode-logo-primary.png"
          alt="MØDE"
          width={1536}
          height={1024}
          priority
          className="h-28 w-auto drop-shadow-[0_0_35px_rgba(245,217,10,0.35)] sm:h-40 md:h-52 lg:h-60"
        />

        <div className="flex flex-col items-center gap-4">
          <h1 className="font-display text-4xl font-bold tracking-[0.08em] text-electric-white sm:text-6xl">
            ENTER M<span className="text-electric-yellow">Ø</span>DE
          </h1>
          <p className="max-w-xl font-display text-sm font-semibold tracking-[0.35em] text-voltage-gold sm:text-base">
            MORE OPPORTUNITIES DETERMINE EVERYTHING
          </p>
          <p className="max-w-md font-body text-sm text-electric-white/70 sm:text-base">
            One realm. Multiple lanes. Choose your dimension.
          </p>
        </div>

        <div className="grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {dimensions.map((d) => {
            const card = (
              <div
                className={`group relative flex h-32 flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border px-4 text-center transition-all duration-300 sm:h-40 ${
                  d.locked
                    ? "cursor-not-allowed border-white/10 bg-white/[0.02] opacity-60"
                    : "border-white/10 bg-white/[0.03] hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.06]"
                }`}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at 50% 20%, ${d.accent}33, transparent 70%)`,
                  }}
                />
                <span className="relative font-display text-lg font-bold tracking-[0.12em] text-electric-white sm:text-xl">
                  {d.name}
                </span>
                <span className="relative font-body text-xs text-electric-white/60">
                  {d.tagline}
                </span>
                {d.locked && (
                  <span className="relative mt-1 rounded-full border border-white/15 px-3 py-1 font-body text-[10px] font-medium tracking-[0.2em] text-electric-white/50">
                    ACTIVATING SOON
                  </span>
                )}
              </div>
            );

            return d.locked ? (
              <div key={d.name} aria-disabled="true">
                {card}
              </div>
            ) : (
              <Link key={d.name} href={d.href}>
                {card}
              </Link>
            );
          })}
        </div>
      </main>

      <footer className="relative z-10 px-6 py-6 text-center font-body text-xs tracking-[0.2em] text-electric-white/40">
        © 2026 MØDE — ENTERM0DE.COM
      </footer>
    </div>
    </IntroSequence>
  );
}
