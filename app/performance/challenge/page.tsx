import type { Metadata } from "next";
import Link from "next/link";
import EventForm from "../EventForm";

export const metadata: Metadata = {
  title: "Challenge MØDE Himself",
  description:
    "Think you got next? Submit your challenge for a real 1v1 against MØDE in front of a crowd.",
};

export default function ChallengeMoPage() {
  return (
    <main className="flex min-h-screen flex-1 items-center px-4 py-28 sm:px-8">
      <div className="mx-auto w-full max-w-3xl rounded-3xl border border-[#a855f7]/25 bg-void-black/90 px-5 py-8 shadow-2xl backdrop-blur-md sm:px-10 sm:py-12">
        <span className="font-display text-xs font-semibold tracking-[0.3em] text-[#a855f7]">
          CHALLENGE MØDE HIMSELF
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-electric-white sm:text-6xl">
          Think you got next?
        </h1>
        <p className="mt-4 max-w-2xl font-body text-sm leading-[1.75] text-electric-white/70 sm:text-base">
          This is the one everybody&apos;s asking for — a real 1v1 against
          MØDE. Put your name in, call your shot, and see if you can back it
          up in front of a crowd.
        </p>

        <EventForm kind="challenge" />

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
