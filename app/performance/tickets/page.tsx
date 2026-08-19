import type { Metadata } from "next";
import Link from "next/link";
import EventForm from "../EventForm";
import { NEXT_CHALLENGE_DATE } from "../links";

export const metadata: Metadata = {
  title: "Get Tickets — Challenge MØDE",
  description:
    "Spectator, competitor, and VIP/courtside tickets for Challenge MØDE — MØDE's live bracket events in Austin.",
};

const TIERS = [
  { name: "Spectator Ticket", price: "$15" },
  { name: "Competitor Entry", price: "$25", note: "format-dependent, feeds the prize pool — register at /performance/register instead" },
  { name: "VIP / Courtside", price: "$35", note: "includes special surprises" },
];

export default function TicketsPage() {
  return (
    <main className="flex min-h-screen flex-1 items-center px-4 py-28 sm:px-8">
      <div className="mx-auto w-full max-w-3xl rounded-3xl border border-[#a855f7]/25 bg-void-black/90 px-5 py-8 shadow-2xl backdrop-blur-md sm:px-10 sm:py-12">
        <span className="font-display text-xs font-semibold tracking-[0.3em] text-[#a855f7]">
          CHALLENGE MØDE · TICKETS
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-electric-white sm:text-6xl">
          Come watch the smoke get talked.
        </h1>
        <p className="mt-4 max-w-2xl font-body text-sm leading-[1.75] text-electric-white/70 sm:text-base">
          Next Challenge MØDE: {NEXT_CHALLENGE_DATE}. Online ticketing isn&apos;t
          live yet — request your tickets below and MØDE will follow up with
          payment and details as soon as the date is locked in.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {TIERS.map((tier) => (
            <div key={tier.name} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4">
              <p className="font-display text-lg font-bold text-electric-white">{tier.price}</p>
              <p className="font-body text-xs tracking-[0.12em] text-electric-white/60">{tier.name}</p>
              {tier.note && (
                <p className="mt-2 font-body text-[11px] leading-relaxed text-electric-white/40">{tier.note}</p>
              )}
            </div>
          ))}
        </div>

        <EventForm kind="tickets" />

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/performance/policies#rules" className="font-body text-xs tracking-[0.18em] text-[#a855f7] hover:text-electric-white">
            SEE RULES &amp; FORMAT →
          </Link>
          <Link href="/performance" className="font-body text-xs tracking-[0.18em] text-[#a855f7] hover:text-electric-white">
            ← BACK TO MØDE EVENTS
          </Link>
        </div>
      </div>
    </main>
  );
}
