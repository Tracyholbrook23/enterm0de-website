import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About MØDE",
  description:
    "The person behind the realm — Mo Niang's story, from Baltimore to Senegal to Milwaukee, basketball to trading to entrepreneurship.",
};

const PRINCIPLES = [
  "Different environments change perspective.",
  "The right relationships open doors.",
  "One opportunity can change an entire trajectory.",
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center gap-14 bg-void-black px-4 py-24 text-center sm:px-12">
      <div className="flex flex-col items-center gap-3">
        <span className="font-body text-xs font-medium tracking-[0.3em] text-voltage-gold">
          THE PERSON BEHIND THE REALM
        </span>
        <h1 className="font-display text-4xl font-bold tracking-[0.08em] text-electric-white sm:text-6xl">
          ABOUT MØDE
        </h1>
      </div>

      <div className="relative aspect-[3/4] w-56 overflow-hidden rounded-2xl border border-voltage-gold/30 sm:w-64">
        <Image
          src="/images/mo-headshot.jpg"
          alt="Mo Niang"
          fill
          sizes="(max-width: 640px) 224px, 256px"
          className="object-cover"
          priority
        />
      </div>

      <div className="flex max-w-2xl flex-col gap-5 text-left font-body text-sm leading-relaxed text-electric-white/70 sm:text-base">
        <p>
          Mo Niang is an entrepreneur, trader and basketball player whose
          life has been shaped by movement, opportunity and proximity.
        </p>
        <p>
          Born in Baltimore, raised across Senegal and Milwaukee, and
          exposed to different environments from an early age, Mo learned
          that the people you meet, the rooms you enter and the
          opportunities you&rsquo;re exposed to can completely change the
          direction of your life.
        </p>
        <p>
          Basketball became one of his first doors. Through AAU and
          high-level competition, he traveled across all 50 states,
          experienced different cultures and environments, and built
          relationships with athletes competing at the highest levels.
          Training with NBA players and growing alongside people he had
          known since childhood reinforced something that would later
          become central to his philosophy: proximity matters.
        </p>
        <p>
          His journey has never followed one traditional path. From
          basketball and financial markets to entrepreneurship,
          partnerships, education, travel and his connection to Senegal,
          each chapter has opened another world.
        </p>
        <p>Rather than choosing one lane, Mo began connecting them.</p>
        <p>
          MØDE was created to bring those worlds together under one
          realm&mdash;a growing ecosystem built around access, performance,
          culture, community and opportunity.
        </p>
        <p>
          Because to Mo, More Opportunities Determine Everything isn&rsquo;t
          just a slogan. It&rsquo;s the principle his life has continuously
          proven.
        </p>
      </div>

      <div className="flex w-full max-w-xl flex-col gap-3">
        {PRINCIPLES.map((line) => (
          <p
            key={line}
            className="font-display text-sm font-semibold tracking-[0.1em] text-electric-white/85 sm:text-base"
          >
            {line}
          </p>
        ))}
      </div>

      <blockquote className="max-w-xl rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-6 font-body text-sm italic leading-relaxed text-electric-white/85 sm:text-base">
        This is the person behind the realm.
        <br />
        This is MØDE. ⚡
        <footer className="mt-3 font-body text-xs not-italic tracking-[0.2em] text-electric-white/50">
          MORE OPPORTUNITIES DETERMINE EVERYTHING.
        </footer>
      </blockquote>

      <p className="max-w-xl font-body text-sm leading-relaxed text-electric-white/60">
        MØDE exists to create, connect, and showcase opportunities across
        multiple realms while encouraging people to move with purpose,
        develop themselves, build freedom, and create a legacy.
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
