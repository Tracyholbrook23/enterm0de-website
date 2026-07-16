import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "../components/motion/Reveal";
import TLink from "../components/motion/TLink";
import { CornerTag, VerticalDivider } from "../components/motion/RealmChrome";
import Principles from "./Principles";

export const metadata: Metadata = {
  title: "About MØDE",
  description:
    "The person behind the realm — Mo Niang's story, from Baltimore to Senegal to Milwaukee, basketball to trading to entrepreneurship.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-void-black">
      <Reveal
        as="section"
        y={0}
        className="relative flex min-h-[92vh] items-end overflow-hidden"
      >
        <Image
          src="/images/mo-headshot.jpg"
          alt="Mo Niang"
          fill
          sizes="100vw"
          priority
          className="absolute inset-0 object-cover object-top"
          style={{ filter: "saturate(.75) brightness(.5)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, #050505 10%, rgba(5,5,5,.55) 45%, rgba(5,5,5,.15) 78%), linear-gradient(90deg, rgba(5,5,5,.78) 0%, transparent 55%)",
          }}
        />
        <VerticalDivider color="rgba(217,169,0,0.55)" side="right" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 text-left sm:px-[6vw] sm:pb-[72px]">
          <span className="font-body text-xs font-medium tracking-[0.3em] text-voltage-gold">
            THE PERSON BEHIND THE REALM
          </span>
          <h1
            className="mt-3 font-display font-bold leading-[0.95] tracking-[0.03em] text-electric-white"
            style={{ fontSize: "clamp(48px, 10vw, 130px)" }}
          >
            ABOUT
            <br />
            MØDE
          </h1>
        </div>

        <CornerTag text="MO NIANG" />
      </Reveal>

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-16 px-4 py-20 text-center sm:px-[6vw] sm:py-24">
        <Reveal className="flex max-w-2xl flex-col gap-[18px] text-left font-body text-[15px] leading-relaxed text-electric-white/70">
          <p className="m-0">
            Mo Niang is an entrepreneur, trader and basketball player whose
            life has been shaped by movement, opportunity and proximity.
          </p>
          <p className="m-0">
            Born in Baltimore, raised across Senegal and Milwaukee, and
            exposed to different environments from an early age, Mo learned
            that the people you meet, the rooms you enter and the
            opportunities you&rsquo;re exposed to can completely change the
            direction of your life.
          </p>
          <p className="m-0">
            Basketball became one of his first doors. Through AAU and
            high-level competition, he traveled across all 50 states,
            experienced different cultures and environments, and built
            relationships with athletes competing at the highest levels.
            Training with NBA players and growing alongside people he had
            known since childhood reinforced something that would later
            become central to his philosophy: proximity matters.
          </p>
          <p className="m-0">
            His journey has never followed one traditional path. From
            basketball and financial markets to entrepreneurship,
            partnerships, education, travel and his connection to Senegal,
            each chapter has opened another world.
          </p>
          <p className="m-0">Rather than choosing one lane, Mo began connecting them.</p>
          <p className="m-0">
            MØDE was created to bring those worlds together under one
            realm&mdash;a growing ecosystem built around access,
            performance, culture, community and opportunity.
          </p>
          <p className="m-0">
            Because to Mo, More Opportunities Determine Everything
            isn&rsquo;t just a slogan. It&rsquo;s the principle his life has
            continuously proven.
          </p>
        </Reveal>

        <Reveal className="w-full max-w-2xl">
          <Principles />
        </Reveal>

        <Reveal
          as="blockquote"
          className="max-w-xl rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-7 text-left font-body text-[15px] italic leading-relaxed text-electric-white/85"
          style={{ margin: 0 }}
        >
          This is the person behind the realm.
          <br />
          This is MØDE. ⚡
          <footer className="mt-3 font-body text-xs not-italic tracking-[0.2em] text-electric-white/50">
            MORE OPPORTUNITIES DETERMINE EVERYTHING.
          </footer>
        </Reveal>

        <Reveal
          as="p"
          className="max-w-xl font-body text-sm leading-relaxed text-electric-white/60"
          style={{ margin: 0 }}
        >
          MØDE exists to create, connect, and showcase opportunities across
          multiple realms while encouraging people to move with purpose,
          develop themselves, build freedom, and create a legacy.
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
