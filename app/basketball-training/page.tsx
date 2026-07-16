import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "../components/motion/Reveal";
import TLink from "../components/motion/TLink";
import { CornerTag, VerticalDivider } from "../components/motion/RealmChrome";

export const metadata: Metadata = {
  title: "MØDE Performance — The Performance Realm",
  description:
    "Basketball training and performance coaching from Mo Niang. Coming soon.",
};

const ACCENT = "#f5a623";

export default function BasketballTrainingPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-void-black">
      <Reveal
        as="section"
        y={0}
        className="relative flex min-h-[92vh] items-end overflow-hidden"
      >
        <Image
          src="/images/basketball-photo-1.jpg"
          alt="MØDE Performance training"
          fill
          sizes="100vw"
          priority
          className="absolute inset-0 object-cover"
          style={{ filter: "saturate(.8) brightness(.62)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, #050505 8%, rgba(5,5,5,.55) 45%, rgba(5,5,5,.15) 75%), linear-gradient(90deg, rgba(5,5,5,.75) 0%, transparent 55%)",
          }}
        />
        <VerticalDivider color="rgba(245,166,35,0.55)" side="right" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 text-left sm:px-[6vw] sm:pb-[72px]">
          <span
            className="mb-4 inline-block rounded-full border px-3.5 py-1.5 font-body text-[10px] font-medium tracking-[0.2em]"
            style={{ borderColor: "rgba(245,166,35,0.4)", color: ACCENT }}
          >
            ACTIVATING SOON
          </span>
          <h1
            className="font-display font-bold tracking-[0.02em] text-electric-white"
            style={{ fontSize: "clamp(52px, 11vw, 150px)", lineHeight: 0.92 }}
          >
            MØDE
            <br />
            PERFORMANCE
          </h1>
          <p
            className="mt-5 font-display font-semibold tracking-[0.3em]"
            style={{ fontSize: "clamp(14px, 2vw, 20px)", color: ACCENT }}
          >
            TRAIN. PERFORM. DOMINATE.
          </p>
          <p className="mt-5 max-w-xl font-body text-[15px] leading-relaxed text-electric-white/75">
            Basketball training and athletic performance — skills and
            drills, athlete development, performance mindset, and camps
            &amp; clinics. Built different. Trained different. Performed
            different.
          </p>
        </div>

        <CornerTag text="03 / THE PERFORMANCE REALM" />
      </Reveal>

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-16 px-4 py-20 text-center sm:px-[6vw] sm:pb-16 sm:pt-24">
        <Reveal
          className="grid w-full max-w-3xl gap-[18px]"
          style={{ gridTemplateColumns: "1.3fr 1fr", gridTemplateRows: "1fr 1fr" }}
        >
          <div
            className="relative overflow-hidden rounded-2xl border border-white/10"
            style={{
              gridRow: "1 / 3",
              transform: "rotate(-1.2deg)",
              boxShadow: "0 30px 60px -25px rgba(0,0,0,0.6)",
            }}
          >
            <Image
              src="/images/basketball-photo-2.jpg"
              alt="MØDE Performance training"
              fill
              sizes="(max-width: 640px) 55vw, 400px"
              className="object-cover"
              style={{ filter: "saturate(.85) brightness(.92)" }}
            />
            <div
              className="absolute inset-x-0 top-0 h-[3px]"
              style={{ background: "linear-gradient(90deg, transparent, #f5a623, transparent)" }}
            />
          </div>
          <div
            className="relative overflow-hidden rounded-2xl border border-white/10"
            style={{ transform: "rotate(1.4deg)", boxShadow: "0 20px 45px -20px rgba(0,0,0,0.55)" }}
          >
            <Image
              src="/images/basketball-jersey.jpg"
              alt="MØDE Performance jersey"
              fill
              sizes="(max-width: 640px) 45vw, 280px"
              className="object-cover"
              style={{ filter: "saturate(.85) brightness(.92)" }}
            />
          </div>
          <div
            className="relative overflow-hidden rounded-2xl border border-white/10"
            style={{ transform: "rotate(-0.6deg)", boxShadow: "0 20px 45px -20px rgba(0,0,0,0.55)" }}
          >
            <Image
              src="/images/basketball-photo-1.jpg"
              alt="MØDE Performance training"
              fill
              sizes="(max-width: 640px) 45vw, 280px"
              className="object-cover"
              style={{ filter: "saturate(.85) brightness(.92)" }}
            />
          </div>
        </Reveal>

        <Reveal className="flex flex-col items-center gap-5">
          <p className="max-w-md font-body text-xs tracking-wide text-electric-white/50">
            The full MØDE Performance realm — programs, pricing, and booking
            — is launching soon.
          </p>
          <TLink
            href="/"
            className="font-body text-sm tracking-[0.2em] text-voltage-gold hover:text-electric-yellow"
          >
            ← BACK TO THE REALM
          </TLink>
        </Reveal>
      </div>
    </div>
  );
}
