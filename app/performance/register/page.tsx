import type { Metadata } from "next";
import Link from "next/link";
import EventForm from "../EventForm";

export const metadata: Metadata = {
  title: "Register to Compete — Challenge MØDE",
  description:
    "Register your bracket entry for Challenge MØDE — 1v1, 2v2, or 3v3. Entry fees build the pot; winner takes the bag.",
};

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen flex-1 items-center px-4 py-28 sm:px-8">
      <div className="mx-auto w-full max-w-3xl rounded-3xl border border-[#a855f7]/25 bg-void-black/90 px-5 py-8 shadow-2xl backdrop-blur-md sm:px-10 sm:py-12">
        <span className="font-display text-xs font-semibold tracking-[0.3em] text-[#a855f7]">
          CHALLENGE MØDE · REGISTER TO COMPETE
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-electric-white sm:text-6xl">
          Put your name in the bracket.
        </h1>
        <p className="mt-4 max-w-2xl font-body text-sm leading-[1.75] text-electric-white/70 sm:text-base">
          MØDE built this for the real ones — 1v1s, 2v2s, 3v3s. Single
          elimination, 8–16 competitors depending on format. Competitor
          entry is $25 (format-dependent, feeds the prize pool) and is
          non-refundable once the bracket is finalized — see the{" "}
          <Link href="/performance/policies#rules" className="text-[#a855f7] hover:text-electric-white">
            full rules &amp; format
          </Link>
          .
        </p>

        <EventForm kind="register" />

        <Link
          href="/performance"
          className="mt-10 inline-block font-body text-xs tracking-[0.18em] text-[#a855f7] hover:text-electric-white"
        >
          ← BACK TO MØDE EVENTS
        </Link>
      </div>
    </main>
  );
}
