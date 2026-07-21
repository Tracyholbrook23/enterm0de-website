import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "../components/motion/Reveal";
import TLink from "../components/motion/TLink";
import StaggerText from "../components/motion/StaggerText";
import { CornerTag } from "../components/motion/RealmChrome";
import PerformanceGallery from "./PerformanceGallery";
import CoreExperiences from "./CoreExperiences";
import ProofOfJourney from "./ProofOfJourney";
import GoalsGrid from "./GoalsGrid";
import Accordion from "../components/motion/Accordion";
import {
  PERFORMANCE_BOOKING_LINKS,
  PERFORMANCE_INQUIRY_LINKS,
} from "./booking-links";

export const metadata: Metadata = {
  title: "MØDE Performance — The Performance Realm",
  description:
    "Basketball training and performance coaching from Mo Niang. Youth groups, private development, Hoop With MØDE, and more — based in Austin, available worldwide.",
};

const ACCENT = "#f5a623";
const BOOKING_URL = PERFORMANCE_BOOKING_LINKS.general;

const STATS = [
  { value: "17 PPG", label: "Freshman year, Eastern Arizona College — led team in scoring, rebounding & steals" },
  { value: "15 PPG", label: "Three Rivers College, led team — plus 5 RPG and 88% from the free-throw line" },
  { value: "38 PTS", label: "College career-high (27 pts at the NCAA Division II level)" },
  { value: "4x", label: "First Team All-Region / All-Conference across two programs" },
];

const SUPPORTING = [
  {
    title: "Run With MØDE",
    desc: "Movement doesn't always need to happen inside a gym — light runs, conditioning, hills, sprints, mobility, and accountability. Pricing based on format, group size, and location.",
  },
  {
    title: "MØDE Performance Lab",
    price: "$100 total combined",
    desc: "Off-court development — film breakdown, mental performance habits, and recovery & mobility education. Can be added to select packages.",
  },
  {
    title: "Recover With MØDE",
    desc: "Mobility, stretching, controlled breathing, balance, and recovery habits. No basketball required — general wellness, not medical treatment or physical therapy.",
  },
  {
    title: "Fuel The MØDE",
    desc: "General performance-lifestyle education — hydration, balanced meals, pre/post-workout fueling, sleep, and consistency. General education, not individualized diet prescription.",
  },
];

const CTA_BUTTONS = [
  { label: "I WANT MY CHILD TO DEVELOP", href: PERFORMANCE_BOOKING_LINKS.youth },
  { label: "I WANT PRIVATE TRAINING", href: PERFORMANCE_BOOKING_LINKS.private },
  { label: "I WANT TO HOOP WITH MØDE", href: PERFORMANCE_BOOKING_LINKS.hoop },
  { label: "I WANT TO IMPROVE MY GAME", href: PERFORMANCE_BOOKING_LINKS.training },
  { label: "I WANT PERFORMANCE / WELLNESS", href: PERFORMANCE_BOOKING_LINKS.wellness },
];

const FAQ = [
  {
    q: "What ages and skill levels do you train?",
    a: "All ages and skill levels — Youth MØDE for kids; Private, Small Group, and Train With MØDE for developing and serious players; plus Hoop With MØDE and adult sessions for anyone who simply wants to play. Different goals, different MØDEs.",
  },
  {
    q: "Where are sessions held?",
    a: "MØDE Performance is based in Austin, Texas, with access to local training locations. Sessions can also be requested worldwide through the Worldwide Booking option.",
  },
  {
    q: "Do I need basketball experience?",
    a: "No. Sessions are built around each participant's current skill level, goals, and comfort with the game.",
  },
  {
    q: "How do I book?",
    a: "Choose your MØDE, select an available time, and confirm the booking with the required payment or deposit. Worldwide requests, Flex Sessions, and Camps + Clinics are inquiry-based for now.",
  },
];

const BOOKING_STEPS = [
  { title: "Choose your MØDE", desc: "Youth Group, Private, Small Group, Hoop With MØDE, Train With MØDE, Performance/Wellness, or Worldwide Request." },
  { title: "Tell us your goal", desc: "What problem are you trying to solve? What would you like to improve?" },
  { title: "Build the experience", desc: "Determine the appropriate session, location, and format." },
  { title: "Confirm", desc: "Complete payment/deposit, waiver, and required information." },
  { title: "Enter MØDE", desc: "Show up ready to work, learn, and enjoy the process." },
  { title: "Follow-up", desc: "Get next-step recommendations, package options, or an independent workout focus." },
];

const BOOKING_POLICIES = [
  "Payment or the stated deposit is required to secure a session.",
  "Please cancel or reschedule at least 24 hours before the session.",
  "Any gym or facility fee will be disclosed before booking is confirmed.",
  "Every participant must complete a waiver and emergency contact form before taking part.",
  "A parent or guardian must authorize participation for anyone under 18. Minor photo/video consent is separate and optional.",
];

export default function BasketballTrainingPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col">
      {/* HERO — full 100vh, vertically centered, full-bleed photo */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/images/basketball-photo-1.jpg"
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
              "linear-gradient(180deg, rgba(5,5,5,.35) 0%, rgba(5,5,5,.55) 55%, #050505 96%), linear-gradient(90deg, rgba(5,5,5,.75) 0%, rgba(5,5,5,.15) 55%)",
          }}
        />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col justify-center px-6 pb-16 sm:px-[6vw]">
          <span
            className="mb-4 inline-block w-fit rounded-full border px-4 py-2 font-display text-[11px] font-semibold tracking-[0.2em]"
            style={{ borderColor: "rgba(245,166,35,0.4)", color: ACCENT }}
          >
            NOW BOOKING · AUSTIN
          </span>

          <h1
            className="font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(48px, 11vw, 150px)", lineHeight: 0.9 }}
          >
            <StaggerText lines={["MØDE", "PERFORMANCE"]} letterDelay={0.04} />
          </h1>

          <p
            className="mt-[18px] max-w-[480px] font-display font-semibold tracking-[0.25em]"
            style={{ fontSize: "15px", color: ACCENT }}
          >
            BASKETBALL. PERFORMANCE. LIFESTYLE.
          </p>

          <p className="mt-4 max-w-[540px] font-body text-[15px] leading-[1.7] text-electric-white/75">
            Real playing experience, high-level competition, and years of
            exposure to elite basketball environments — brought to athletes
            at every level. Based in Austin, Texas. Available worldwide.
          </p>

          <div className="mt-[26px] flex flex-wrap items-center gap-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-[30px] py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              BOOK YOUR MØDE
            </a>
            <a
              href="#pricing"
              className="rounded-full border border-white/25 px-[30px] py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] text-electric-white transition-colors hover:border-white/60"
            >
              SEE PROGRAMS &amp; PRICING
            </a>
          </div>
        </div>

        <CornerTag text="03 / THE PERFORMANCE REALM" />
      </section>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-24 px-4 py-24 text-center sm:px-[6vw] sm:py-[120px]">
        {/* MEET MO */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            01 / WHY TRAIN WITH MO?
          </span>
          <h2
            className="mt-2.5 max-w-[820px] font-display font-bold leading-[1.05] text-electric-white"
            style={{ fontSize: "clamp(32px, 5.5vw, 58px)" }}
          >
            Former college player. Elite-level training experience.
          </h2>
          <p className="mt-5 max-w-[720px] font-body text-[15px] leading-[1.75] text-electric-white/70">
            Mo Niang brings real playing experience, high-level competition,
            and years of exposure to elite basketball environments into MØDE
            Performance. His approach isn&apos;t based only on drills learned
            online — it comes from actually playing the game at a high
            level, competing against elite talent, learning from respected
            coaches and trainers, and experiencing firsthand what it takes to
            perform in demanding basketball environments.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-6"
              >
                <div
                  className="font-display text-[28px] font-bold leading-none sm:text-[34px]"
                  style={{ color: ACCENT }}
                >
                  {stat.value}
                </div>
                <p className="mt-2.5 font-body text-[12.5px] leading-[1.5] text-electric-white/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-[720px] font-body text-[15px] leading-[1.75] text-electric-white/70">
            Beyond organized college competition, Mo trained extensively in
            high-level environments through Texas Pro Academy and other elite
            basketball settings in Texas — competing directly in drills,
            workouts, live play, and basketball runs alongside NBA players,
            high-major NCAA Division I players, and international
            professional players, including Alex Caruso, Jarrett Allen,
            Armoni Brooks, and Jamal Shead.
          </p>

          <div className="mt-11">
            <PerformanceGallery />
          </div>
        </Reveal>

        {/* PROOF OF THE JOURNEY */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            02 / PROOF OF THE JOURNEY
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(30px, 5vw, 48px)" }}
          >
            Don&apos;t just read the résumé. Watch the work.
          </h2>
          <p className="mt-2.5 max-w-[600px] font-body text-sm text-electric-white/45">
            Mo&apos;s own basketball journey — training, competing, and
            playing at a high level.
          </p>
          <div className="mt-9">
            <ProofOfJourney />
          </div>
        </Reveal>

        {/* DIFFERENT GOALS */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            03 / DIFFERENT GOALS. DIFFERENT MØDES.
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(30px, 5vw, 48px)" }}
          >
            What are you trying to solve?
          </h2>
          <p className="mt-2.5 max-w-[640px] font-body text-sm leading-relaxed text-electric-white/50">
            Mo isn&apos;t trying to convince everyone there&apos;s only one
            correct way to train. The goal isn&apos;t to sell random
            workouts — it&apos;s to provide real value that solves a real
            problem.
          </p>

          <div className="mt-9">
            <GoalsGrid />
          </div>
        </Reveal>

        {/* CORE EXPERIENCES & PRICING */}
        <Reveal id="pricing" className="w-full scroll-mt-24 text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            04 / CORE EXPERIENCES &amp; LAUNCH PRICING
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(32px, 5.5vw, 58px)" }}
          >
            Pick your MØDE.
          </h2>
          <p className="mt-2.5 max-w-[600px] font-body text-sm text-electric-white/45">
            Launch pricing — every card books directly through Calendly.
          </p>
          <div className="mt-11">
            <CoreExperiences />
          </div>
        </Reveal>

        {/* SUPPORTING EXPERIENCES */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            05 / SUPPORTING PERFORMANCE EXPERIENCES
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(30px, 5vw, 48px)" }}
          >
            More than just drills.
          </h2>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {SUPPORTING.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border px-6 py-6"
                style={{
                  borderColor: "rgba(245,166,35,0.22)",
                  background: "rgba(245,166,35,0.05)",
                }}
              >
                <div className="mb-2 flex items-center gap-2.5">
                  <h3 className="font-display text-base font-bold text-electric-white">
                    {item.title}
                  </h3>
                  {item.price && (
                    <span
                      className="ml-auto font-display text-xs font-semibold"
                      style={{ color: ACCENT }}
                    >
                      {item.price}
                    </span>
                  )}
                </div>
                <p className="font-body text-[13.5px] leading-[1.6] text-electric-white/80">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* WORLDWIDE / TRAVEL */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            06 / MØDE PERFORMANCE WORLDWIDE
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(30px, 5vw, 48px)" }}
          >
            Based in Austin. Built to move.
          </h2>
          <p className="mt-5 max-w-[720px] font-body text-[15px] leading-[1.75] text-electric-white/70">
            MØDE Performance is based in Austin, Texas, with access to local
            training locations. Athletes and communities may also request
            sessions in other cities, states, and countries — if MØDE is
            already traveling to a destination, the client and MØDE can
            coordinate an available gym or court together. Wherever MØDE
            goes, basketball comes with it.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <p className="font-body text-[13.5px] text-electric-white/55">
              <span style={{ color: ACCENT }}>•</span> MØDE already in your
              city — standard session/group pricing plus applicable facility
              costs.
            </p>
            <p className="font-body text-[13.5px] text-electric-white/55">
              <span style={{ color: ACCENT }}>•</span> Request MØDE
              specifically in your city — custom quote based on package,
              travel, accommodation, and number of athletes.
            </p>
            <p className="font-body text-[13.5px] text-electric-white/55">
              <span style={{ color: ACCENT }}>•</span> Camps + Clinics —
              activating soon, waitlist only for now.
            </p>
          </div>
        </Reveal>

        {/* HOW BOOKING WORKS */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            07 / HOW BOOKING WORKS
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(30px, 5vw, 48px)" }}
          >
            Six steps to entering MØDE.
          </h2>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BOOKING_STEPS.map((step, i) => (
              <div
                key={step.title}
                className="rounded-2xl border px-6 py-6"
                style={{
                  borderColor: "rgba(245,166,35,0.22)",
                  background: "rgba(245,166,35,0.05)",
                }}
              >
                <div className="mb-2.5 flex items-center gap-2.5">
                  <span
                    className="flex h-7 w-7 flex-none items-center justify-center rounded-full font-display text-xs font-bold"
                    style={{ background: ACCENT, color: "#050505" }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-display text-[15px] font-bold text-electric-white">
                    {step.title}
                  </h3>
                </div>
                <p className="font-body text-[13px] leading-[1.55] text-electric-white/80">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-6 sm:px-7">
            <h3 className="font-display text-base font-bold text-electric-white">
              Before you confirm
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {BOOKING_POLICIES.map((policy) => (
                <div key={policy} className="flex items-start gap-2.5">
                  <span
                    className="mt-1 flex h-4 w-4 flex-none items-center justify-center rounded-full border text-[9px]"
                    style={{ borderColor: ACCENT, color: ACCENT }}
                  >
                    ✓
                  </span>
                  <p className="font-body text-[12.5px] leading-relaxed text-electric-white/65">
                    {policy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* BOOK YOUR MØDE */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            08 / BOOK YOUR MØDE
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(32px, 5.5vw, 58px)" }}
          >
            What are you here for?
          </h2>

          <div className="mt-9 flex flex-wrap gap-3">
            {CTA_BUTTONS.map((button) => (
              <a
                key={button.label}
                href={button.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border px-6 py-3 font-display text-[12px] font-semibold tracking-[0.15em] text-electric-white transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  borderColor: "rgba(245,166,35,0.5)",
                  background: "rgba(245,166,35,0.14)",
                }}
              >
                {button.label} →
              </a>
            ))}
            <a
              href={PERFORMANCE_INQUIRY_LINKS.city}
              className="rounded-full border px-6 py-3 font-display text-[12px] font-semibold tracking-[0.15em] text-electric-white transition-all duration-200 hover:-translate-y-0.5"
              style={{
                borderColor: "rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.06)",
              }}
            >
              BRING MØDE TO MY CITY →
            </a>
          </div>

          <div className="mt-6 rounded-2xl border px-7 py-6" style={{ borderColor: "rgba(245,166,35,0.3)", background: "rgba(245,166,35,0.07)" }}>
            <div className="font-display text-[15px] font-bold text-electric-white">
              Don&apos;t see a time that works?
            </div>
            <p className="mt-1.5 max-w-xl font-body text-[13px] leading-relaxed text-electric-white/80">
              Request a MØDE Flex Session — submit your preferred date/time
              and we&apos;ll confirm availability. Covers special morning
              workouts, evening adult hoop sessions, film breakdowns, Run
              With MØDE sessions, and other custom requests.
            </p>
            <a
              href={PERFORMANCE_INQUIRY_LINKS.flex}
              className="mt-4 inline-block border-b pb-1 font-display text-[12px] font-bold tracking-[0.15em]"
              style={{ color: ACCENT, borderColor: "rgba(245,166,35,0.5)" }}
            >
              REQUEST A FLEX SESSION →
            </a>
          </div>

          <div className="mt-6 flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-7 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-display text-lg font-bold text-electric-white">
                Ready to enter MØDE?
              </div>
              <p className="mt-1.5 max-w-md font-body text-[13px] leading-relaxed text-electric-white/55">
                Booking runs through Calendly. Sessions require a waiver and,
                for participants under 18, parent/guardian authorization.
                MØDE Performance is unavailable July 23–28, 2026 (family
                time) — Austin availability resumes ~July 29.
              </p>
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-none rounded-full px-8 py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              BOOK YOUR MØDE
            </a>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href={PERFORMANCE_INQUIRY_LINKS.city}
              className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-4 font-display text-xs font-semibold tracking-[0.12em] text-electric-white transition-colors hover:border-[#f5a623]/50"
            >
              REQUEST MY CITY →
            </a>
            <a
              href={PERFORMANCE_INQUIRY_LINKS.waitlist}
              className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-4 font-display text-xs font-semibold tracking-[0.12em] text-electric-white transition-colors hover:border-[#f5a623]/50"
            >
              CAMPS + CLINICS WAITLIST →
            </a>
          </div>
        </Reveal>

        {/* FAQ */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            09 / FAQ
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(30px, 5vw, 48px)" }}
          >
            Before you enter MØDE.
          </h2>
          <div className="mt-8">
            <Accordion items={FAQ} />
          </div>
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
