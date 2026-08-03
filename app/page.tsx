import Image from "next/image";
import IntroSequence from "./components/IntroSequence";
import { type Dimension } from "./components/DimensionCard";
import InstagramFeed from "./components/InstagramFeed";
import HeroHeadline from "./components/home/HeroHeadline";
import ScrollCue from "./components/home/ScrollCue";
import HeroParallax from "./components/home/HeroParallax";
import StatementSection from "./components/home/StatementSection";
import DimensionGrid from "./components/home/DimensionGrid";
import Marquee from "./components/home/Marquee";
import CtaSection from "./components/home/CtaSection";

const dimensions: Dimension[] = [
  {
    name: "1HOUSE",
    tagline: "The Opportunity Realm",
    href: "/1house",
    locked: false,
    accent: "#3ddc84",
    image: "/images/1houselogo.jpeg",
    index: "01",
  },
  {
    name: "TRADING",
    tagline: "The Market Realm",
    href: "/trading",
    locked: false,
    accent: "#22d3ee",
    image: "/images/trading-chart-1.jpg",
    index: "02",
  },
  {
    name: "MØDE PERFORMANCE",
    tagline: "Train. Perform. Dominate.",
    subline: "Basketball Training & Performance",
    href: "/basketball-training",
    locked: false,
    accent: "#f5a623",
    image: "/images/basketball-photo-1.jpg",
    index: "03",
  },
  {
    name: "SENEGAL MARKETPLACE",
    tagline: "The Culture Realm",
    href: "/senegal",
    locked: false,
    accent: "#e6483c",
    image: "/images/senegal/IMG_2446.JPG",
    index: "04",
  },
];

export default function Home() {
  return (
    <IntroSequence>
      <div className="relative flex min-h-screen flex-1 flex-col overflow-hidden">
        <div className="chrome-grain pointer-events-none absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void-black/30 via-transparent to-void-black" />

        <main className="relative z-10 flex flex-1 flex-col items-center text-center">
          <section className="relative flex min-h-screen w-full flex-col items-center justify-center gap-8 px-4 py-14 text-center sm:gap-10 sm:px-12 sm:py-20">
            <HeroParallax>
              <div className="flex flex-col items-center gap-8 sm:gap-10">
                <Image
                  src="/images/mode-logo-primary.png"
                  alt="MØDE"
                  width={1536}
                  height={1024}
                  priority
                  className="h-36 w-auto drop-shadow-[0_0_35px_rgba(245,217,10,0.35)] sm:h-52 md:h-64 lg:h-80"
                />

                <div className="flex flex-col items-center gap-4">
                  <HeroHeadline />
                  <p className="max-w-xl font-display text-sm font-semibold tracking-[0.35em] text-voltage-gold sm:text-base">
                    MORE OPPORTUNITIES DETERMINE EVERYTHING
                  </p>
                  <p className="max-w-md font-body text-sm text-electric-white/70 sm:text-base">
                    One realm. Multiple lanes. Choose your dimension.
                  </p>
                </div>
              </div>
            </HeroParallax>
            <ScrollCue />
          </section>

          <StatementSection />
          <DimensionGrid dimensions={dimensions} />
          <Marquee />
          <CtaSection />

          <InstagramFeed />
        </main>
      </div>
    </IntroSequence>
  );
}
