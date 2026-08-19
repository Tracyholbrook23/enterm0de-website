import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Event Policies — MØDE Events",
  description:
    "Rules, waiver, code of conduct, refund policy, and FAQ for MØDE's Weekly Runs, Challenge MØDE, and Challenge MØDE Himself.",
};

export default function EventPoliciesPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center gap-10 bg-void-black px-4 py-24 text-center sm:px-12">
      <div className="flex flex-col items-center gap-2">
        <h1 className="font-display text-3xl font-bold tracking-[0.08em] text-electric-white sm:text-5xl">
          MØDE EVENT POLICIES
        </h1>
        <p className="font-body text-xs tracking-[0.2em] text-electric-white/40">
          APPLIES TO ALL MØDE EVENTS — WEEKLY RUNS, CHALLENGE MØDE, AND CHALLENGE MØDE HIMSELF
        </p>
      </div>

      <div className="max-w-2xl rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left font-body text-xs leading-relaxed text-electric-white/70">
        This policy is a starting draft prepared from Mo&apos;s event spec.
        It has not been reviewed by a licensed attorney — treat it as a
        working policy until legal review is complete, same as the site&apos;s
        other legal pages.
      </div>

      <div className="flex max-w-2xl flex-col gap-6 text-left font-body text-sm leading-relaxed text-electric-white/75 sm:text-base">
        <h2 id="rules" className="scroll-mt-24 font-display text-lg font-bold tracking-[0.1em] text-electric-white">
          RULES &amp; FORMAT
        </h2>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            WEEKLY RUNS
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-electric-white/70">
            <li>Open to approved applicants only — access is confirmed by email or text after review.</li>
            <li>Missing two consecutive weeks without notice may lose your standing access, and the spot opens to the waitlist.</li>
            <li>Standard pickup rules apply — win by 2, call your own fouls unless otherwise stated day-of.</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-2 font-display text-base font-bold tracking-[0.1em] text-electric-white">
            CHALLENGE MØDE — BRACKET PLAY
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-electric-white/70">
            <li>Single elimination bracket, 8–16 competitors depending on format (1v1, 2v2, 3v3).</li>
            <li>1v1: first to 30, win by 2, with halftime breaks.</li>
            <li>2v2 / 3v3: first to 30 (set per event), win by 2, with halftime breaks.</li>
            <li>5-minute grace period for check-in — a no-show after that forfeits the match.</li>
            <li>Tiebreaker: sudden point wins it.</li>
            <li>MØDE reserves final say on any disputed call.</li>
          </ul>
        </div>

        <h2 id="waiver" className="mt-2 scroll-mt-24 font-display text-lg font-bold tracking-[0.1em] text-electric-white">
          WAIVER
        </h2>
        <p className="text-electric-white/70">
          By participating in or attending any MØDE event, I acknowledge
          that basketball and physical competition carry an inherent risk of
          injury, and I voluntarily assume that risk. I release MØDE, its
          organizers, and the venue from liability for injuries sustained
          during the event, except in cases of gross negligence.
        </p>

        <h2 className="mt-2 font-display text-lg font-bold tracking-[0.1em] text-electric-white">
          CODE OF CONDUCT
        </h2>
        <p className="text-electric-white/70">
          Competitive energy, trash talk, and callouts are part of the
          culture — that&apos;s what MØDE is built on. Real disrespect,
          fighting, or unsportsmanlike conduct is not. Anyone who crosses
          that line will be removed from the event without refund.
        </p>

        <h2 id="refund" className="mt-2 scroll-mt-24 font-display text-lg font-bold tracking-[0.1em] text-electric-white">
          REFUND &amp; CANCELLATION POLICY
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-electric-white/70">
          <li>Spectator tickets are refundable up to 48 hours before the event, and non-refundable after that.</li>
          <li>Competitor entry is non-refundable once the bracket is finalized.</li>
          <li>If MØDE cancels or reschedules an event, all tickets are refunded or transferred, attendee&apos;s choice.</li>
        </ul>

        <h2 className="mt-2 font-display text-lg font-bold tracking-[0.1em] text-electric-white">
          PHOTO / VIDEO RELEASE
        </h2>
        <p className="text-electric-white/70">
          By attending or participating in any MØDE event, you consent to
          being photographed and filmed for MØDE&apos;s content and
          promotional use across social media and the website.
        </p>

        <h2 id="faq" className="mt-2 scroll-mt-24 font-display text-lg font-bold tracking-[0.1em] text-electric-white">
          FAQ
        </h2>
        <div className="flex flex-col gap-4">
          <div>
            <h3 className="mb-1 font-display text-sm font-bold text-electric-white">What should I bring?</h3>
            <p className="text-electric-white/70">Comfortable gear, water, and ID for check-in.</p>
          </div>
          <div>
            <h3 className="mb-1 font-display text-sm font-bold text-electric-white">Is there parking?</h3>
            <p className="text-electric-white/70">Yes.</p>
          </div>
          <div>
            <h3 className="mb-1 font-display text-sm font-bold text-electric-white">Are there age restrictions?</h3>
            <p className="text-electric-white/70">
              You must be 13+ to compete; all ages are welcome to watch.
              Competitors under 18 can only be matched against opponents
              within a 2-year age gap. Competitors 18 and over can be
              matched against any other competitor 18 or over.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-display text-sm font-bold text-electric-white">What if it rains, or there&apos;s a venue issue?</h3>
            <p className="text-electric-white/70">
              MØDE will email affected attendees and get the issue resolved.
            </p>
          </div>
        </div>

        <h2 className="mt-2 font-display text-lg font-bold tracking-[0.1em] text-electric-white">
          CONTACT
        </h2>
        <p className="text-electric-white/70">
          Questions about tickets, applications, or events:{" "}
          <a href="mailto:connect@enterm0de.com" className="text-[#a855f7] hover:text-electric-white">
            connect@enterm0de.com
          </a>{" "}
          or Instagram{" "}
          <a
            href="https://www.instagram.com/enter.m0de"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#a855f7] hover:text-electric-white"
          >
            @enter.m0de
          </a>
          .
        </p>
      </div>

      <Link href="/performance" className="font-body text-sm tracking-[0.2em] text-[#a855f7] hover:text-electric-white">
        ← BACK TO MØDE EVENTS
      </Link>
    </div>
  );
}
