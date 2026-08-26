import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "../components/motion/Reveal";
import TLink from "../components/motion/TLink";
import StaggerText from "../components/motion/StaggerText";
import { CornerTag } from "../components/motion/RealmChrome";
import Accordion from "../components/motion/Accordion";
import InstagramFeed from "../components/InstagramFeed";
import { EVENTS_LINKS, NEXT_CHALLENGE_DATE } from "./links";

export const metadata: Metadata = {
  title: "MØDE Events — Weekly Runs & Challenge MØDE",
  description:
    "MØDE brings basketball culture back to Austin. Real competition, real community — weekly pickup runs, ticketed Challenge MØDE brackets, and a public 1v1 challenge to Mo himself.",
};

const ACCENT = "#a855f7";

const TICKET_TIERS = [
  { label: "Spectator Ticket", price: "$15" },
  { label: "Competitor Entry", price: "$25", note: "format-dependent, feeds the prize pool" },
  { label: "VIP / Courtside", price: "$35", note: "includes special surprises" },
];

const WHAT_TO_EXPECT = [
  { title: "MØDE Collectives", desc: "Shop the iced-out watches, newest sneakers, and more apparel live.", href: "/senegal" },
  { title: "Senegal Marketplace", desc: "Authentic Senegalese products, in person.", href: "/senegal" },
  { title: "Trading & Capital", desc: "Learn how MØDE builds wealth beyond the court.", href: "/trading" },
  { title: "1House", desc: "Connect with the education platform behind it all.", href: "/1house" },
];

const FAQ = [
  { q: "What should I bring?", a: "Comfortable gear, water, and ID for check-in." },
  { q: "Is there parking?", a: "Yes." },
  {
    q: "Are there age restrictions?",
    a: "You must be 13+ to compete; all ages are welcome to watch. Competitors under 18 can only be matched against opponents within a 2-year age gap.",
  },
  {
    q: "What if it rains, or there's a venue issue?",
    a: "MØDE will email affected attendees and get the issue resolved.",
  },
];

export default function PerformanceEventsPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col">
      {/* HERO */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <Image
          src="/images/events-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,5,5,.35) 0%, rgba(5,5,5,.55) 55%, #050505 96%), linear-gradient(90deg, rgba(5,5,5,.85) 0%, rgba(5,5,5,.25) 55%)",
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-6 py-28 sm:px-[6vw]">
          <span
            className="mb-4 inline-block w-fit rounded-full border px-4 py-2 font-display text-[11px] font-semibold tracking-[0.2em]"
            style={{ borderColor: "rgba(168,85,247,0.4)", color: ACCENT }}
          >
            WEEKLY · AUSTIN, TX
          </span>

          <h1
            className="font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(44px, 10vw, 128px)", lineHeight: 0.95 }}
          >
            <StaggerText lines={["MØDE", "EVENTS"]} letterDelay={0.04} />
          </h1>

          <p className="mt-[18px] max-w-[560px] font-body text-[15px] leading-[1.7] text-electric-white/75">
            MØDE brings basketball culture back to Austin. Real competition,
            real community, no fluff. Weekly runs. Live challenges. Events
            that bring the city together.
          </p>

          <div className="mt-[26px] flex flex-wrap items-center gap-3">
            <TLink
              href={EVENTS_LINKS.apply}
              className="rounded-full px-[30px] py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              RSVP FREE — WEEKLY RUNS
            </TLink>
            <TLink
              href={EVENTS_LINKS.challenge}
              className="rounded-full border px-[24px] py-3.5 font-display text-[12px] font-semibold tracking-[0.17em] text-electric-white transition-colors hover:border-[#a855f7]/70 hover:text-[#a855f7]"
              style={{ borderColor: "rgba(168,85,247,0.5)", background: "rgba(168,85,247,0.08)" }}
            >
              CHALLENGE MØDE HIMSELF
            </TLink>
          </div>
        </div>

        <CornerTag text="EVENTS REALM" />
      </section>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-24 px-4 py-24 text-center sm:px-[6vw] sm:py-[120px]">
        {/* 01 — WEEKLY RUNS */}
        <Reveal className="w-full text-left">
          <span className="font-display text-xs font-semibold tracking-[0.35em]" style={{ color: ACCENT }}>
            01 / WEEKLY RUNS
          </span>
          <h2 className="mt-2.5 font-display font-bold text-electric-white" style={{ fontSize: "clamp(30px, 5vw, 48px)" }}>
            Apply for access.
          </h2>
          <p className="mt-3 max-w-[660px] font-body text-[15px] leading-[1.7] text-electric-white/65">
            MØDE keeps these runs tight — quality over crowd. This isn&apos;t
            an open gym, it&apos;s a run built with people who actually
            hoop. Apply below for access — MØDE reviews every application:
            tell us about your experience, your run history, and what level
            you play at. Once approved, you&apos;re in for every week.
          </p>
          <p className="mt-4 font-display text-xs font-semibold tracking-[0.2em] text-electric-white/50">
            AUSTIN, TX — EVERY SATURDAY, 10AM CST
          </p>
          <div className="mt-6">
            <TLink
              href={EVENTS_LINKS.apply}
              className="inline-block rounded-full px-7 py-3.5 font-display text-[12.5px] font-semibold tracking-[0.18em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              APPLY FOR ACCESS
            </TLink>
          </div>
        </Reveal>

        {/* 02 — CHALLENGE CLIPS */}
        <Reveal className="w-full text-left">
          <span className="font-display text-xs font-semibold tracking-[0.35em]" style={{ color: ACCENT }}>
            02 / CHALLENGE CLIPS
          </span>
          <h2 className="mt-2.5 font-display font-bold text-electric-white" style={{ fontSize: "clamp(30px, 5vw, 48px)" }}>
            Straight from the runs.
          </h2>
          <p className="mt-3 max-w-[660px] font-body text-[15px] leading-[1.7] text-electric-white/65">
            Shooting challenges, call-outs, and the plays that start next
            week&apos;s beef.
          </p>
          <div className="mt-9 flex justify-center">
            <InstagramFeed />
          </div>
        </Reveal>

        {/* 03 — CHALLENGE MØDE */}
        <Reveal className="w-full text-left">
          <span className="font-display text-xs font-semibold tracking-[0.35em]" style={{ color: ACCENT }}>
            03 / CHALLENGE MØDE
          </span>
          <h2 className="mt-2.5 font-display font-bold text-electric-white" style={{ fontSize: "clamp(30px, 5vw, 48px)" }}>
            1v1s. 2v2s. 3v3s. Winner takes the bag.
          </h2>
          <p className="mt-3 max-w-[660px] font-body text-[15px] leading-[1.7] text-electric-white/65">
            MØDE built this for the real ones. Entry fees build the pot —
            winner takes the bag.
          </p>
          <p className="mt-4 font-display text-xs font-semibold tracking-[0.2em] text-electric-white/50">
            NEXT CHALLENGE MØDE: {NEXT_CHALLENGE_DATE}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {TICKET_TIERS.map((tier) => (
              <div key={tier.label} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4">
                <p className="font-display text-lg font-bold text-electric-white">{tier.price}</p>
                <p className="font-body text-xs tracking-[0.12em] text-electric-white/60">{tier.label}</p>
                {tier.note && <p className="mt-2 font-body text-[11px] leading-relaxed text-electric-white/40">{tier.note}</p>}
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <TLink
              href={EVENTS_LINKS.tickets}
              className="rounded-full px-7 py-3.5 font-display text-[12.5px] font-semibold tracking-[0.18em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              GET TICKETS
            </TLink>
            <TLink
              href={EVENTS_LINKS.register}
              className="rounded-full border px-7 py-3.5 font-display text-[12.5px] font-semibold tracking-[0.18em] text-electric-white transition-colors hover:border-[#a855f7]/70 hover:text-[#a855f7]"
              style={{ borderColor: "rgba(168,85,247,0.5)", background: "rgba(168,85,247,0.08)" }}
            >
              REGISTER TO COMPETE
            </TLink>
            <TLink
              href={`${EVENTS_LINKS.policies}#rules`}
              className="rounded-full border border-white/25 px-7 py-3.5 font-display text-[12.5px] font-semibold tracking-[0.18em] text-electric-white transition-colors hover:border-white/60"
            >
              SEE RULES &amp; FORMAT
            </TLink>
          </div>
        </Reveal>

        {/* 04 — CHALLENGE MØDE HIMSELF */}
        <Reveal className="w-full text-left">
          <span className="font-display text-xs font-semibold tracking-[0.35em]" style={{ color: ACCENT }}>
            04 / CHALLENGE MØDE HIMSELF
          </span>
          <h2 className="mt-2.5 font-display font-bold text-electric-white" style={{ fontSize: "clamp(30px, 5vw, 48px)" }}>
            Think you got next?
          </h2>
          <p className="mt-3 max-w-[660px] font-body text-[15px] leading-[1.7] text-electric-white/65">
            MØDE will take that smoke. This is the one everybody&apos;s
            asking for — a real 1v1 against MØDE. Put your name in, call
            your shot, and see if you can back it up in front of a crowd.
          </p>
          <div className="mt-6">
            <TLink
              href={EVENTS_LINKS.challenge}
              className="inline-block rounded-full px-7 py-3.5 font-display text-[12.5px] font-semibold tracking-[0.18em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              SUBMIT YOUR CHALLENGE
            </TLink>
          </div>
        </Reveal>

        {/* 05 — WHAT TO EXPECT */}
        <Reveal className="w-full text-left">
          <span className="font-display text-xs font-semibold tracking-[0.35em]" style={{ color: ACCENT }}>
            05 / WHAT TO EXPECT
          </span>
          <h2 className="mt-2.5 font-display font-bold text-electric-white" style={{ fontSize: "clamp(30px, 5vw, 48px)" }}>
            More than a game.
          </h2>
          <p className="mt-3 max-w-[660px] font-body text-[15px] leading-[1.7] text-electric-white/65">
            This is the full MØDE experience under one roof. Come for the
            competition. Leave knowing the whole movement. Other
            sponsorships will be announced at events.
          </p>
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {WHAT_TO_EXPECT.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-6 text-left transition-colors hover:border-[#a855f7]/55 hover:bg-[#a855f7]/[0.06]"
              >
                <h3 className="font-display text-xl font-bold text-electric-white">{item.title}</h3>
                <p className="mt-2 font-body text-[13px] leading-relaxed text-electric-white/65">{item.desc}</p>
                <span className="mt-4 inline-block font-display text-xs font-bold tracking-[0.14em] text-electric-white group-hover:text-[#a855f7]">
                  EXPLORE →
                </span>
              </Link>
            ))}
          </div>
        </Reveal>

        {/* 06 — PAST CHALLENGES */}
        <Reveal className="w-full text-left">
          <span className="font-display text-xs font-semibold tracking-[0.35em]" style={{ color: ACCENT }}>
            06 / PAST CHALLENGES
          </span>
          <h2 className="mt-2.5 font-display font-bold text-electric-white" style={{ fontSize: "clamp(30px, 5vw, 48px)" }}>
            The recaps start here.
          </h2>
          <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-10 text-center">
            <p className="font-body text-sm text-electric-white/50">
              Recap reel, final scores, and next-round call-outs land here
              after Challenge MØDE #1.
            </p>
          </div>
        </Reveal>

        {/* 07 — TRAIN AT HOME */}
        <Reveal className="w-full text-left">
          <span className="font-display text-xs font-semibold tracking-[0.35em]" style={{ color: ACCENT }}>
            07 / TRAIN AT HOME
          </span>
          <h2 className="mt-2.5 font-display font-bold text-electric-white" style={{ fontSize: "clamp(30px, 5vw, 48px)" }}>
            No gym required.
          </h2>
          <p className="mt-3 max-w-[660px] font-body text-[15px] leading-[1.7] text-electric-white/65">
            Yoga and at-home workout content — building toward a $29/month
            membership. Video library launching soon.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span
              className="rounded-full border px-6 py-3 font-display text-[12px] font-semibold tracking-[0.16em] text-electric-white/50"
              style={{ borderColor: "rgba(168,85,247,0.25)" }}
            >
              ACTIVATING SOON
            </span>
            <TLink
              href="/basketball-training#memberships"
              className="font-display text-xs font-semibold tracking-[0.16em] hover:text-electric-white"
              style={{ color: ACCENT }}
            >
              SEE MØDE HOME &amp; FLOW MEMBERSHIPS →
            </TLink>
          </div>
        </Reveal>

        {/* FAQ */}
        <Reveal className="w-full text-left">
          <span className="font-display text-xs font-semibold tracking-[0.35em]" style={{ color: ACCENT }}>
            FAQ
          </span>
          <div className="mt-6">
            <Accordion items={FAQ} />
          </div>
          <p className="mt-6 font-body text-sm text-electric-white/60">
            Full rules, waiver, refund policy, and code of conduct live on
            the{" "}
            <Link href={EVENTS_LINKS.policies} className="hover:text-electric-white" style={{ color: ACCENT }}>
              MØDE Event Policies
            </Link>{" "}
            page.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
