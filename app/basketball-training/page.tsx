import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "../components/motion/Reveal";
import TLink from "../components/motion/TLink";
import StaggerText from "../components/motion/StaggerText";
import { CornerTag } from "../components/motion/RealmChrome";
import AnimatedFeatureGrid from "./AnimatedFeatureGrid";
import Accordion from "../components/motion/Accordion";
import {
  PERFORMANCE_BOOKING_LINKS,
  PERFORMANCE_INQUIRY_LINKS,
} from "./booking-links";

export const metadata: Metadata = {
  title: "MØDE Performance — The Performance Realm",
  description:
    "Basketball performance training from Mo Niang — Sharpshooter MØDE, MØDE Athleticism, and the MØDE 1v1 Challenge. Based in Austin, Texas, and expanding.",
};

const ACCENT = "#f5a623";
const BOOKING_URL = PERFORMANCE_BOOKING_LINKS.general;

// Sourced from Mo's "Sharpshooter M0DE & athleticism M0DE" doc (shared
// 2026-07-23) — two new specialty pathways beyond general training.
const SHARPSHOOTER_FEATURES = [
  { title: "Shooting Mechanics", desc: "Develop balance, alignment, rhythm, release, and a repeatable shooting foundation." },
  { title: "Game-Speed Shooting", desc: "Train catch-and-shoot opportunities, movement shooting, pull-ups, transition shots, and shots players actually encounter in games." },
  { title: "Shot Creation", desc: "Learn footwork, separation, change of pace, step-backs, pull-ups, and how to create quality looks against defenders." },
  { title: "Range Development", desc: "Build the mechanics, strength, and confidence needed to comfortably extend shooting range without sacrificing form." },
  { title: "Footwork & Preparation", desc: "Improve how you prepare before the catch, position your feet, get into your shot quickly, and stay balanced." },
  { title: "Basketball IQ & Shot Selection", desc: "Learn when to shoot, where your best opportunities come from, how to read defenders, and how to find your spots." },
  { title: "Confidence Under Pressure", desc: "Develop the mentality to trust your preparation, stay composed, and confidently take the right shot when it matters." },
];

const ATHLETICISM_FEATURES = [
  { title: "Vertical Jump Development", desc: "Train the mechanics, strength, coordination, and explosiveness that contribute to jumping higher." },
  { title: "Jump Technique", desc: "Learn proper one-foot and two-foot jumping approaches, penultimate-step mechanics, arm swing, timing, and takeoff positioning." },
  { title: "Explosiveness & First-Step Quickness", desc: "Develop the ability to generate force quickly for drives, defensive reactions, transitions, rebounds, and finishes." },
  { title: "Speed & Agility", desc: "Improve acceleration, deceleration, lateral movement, change of direction, and overall court movement." },
  { title: "Body Control & Coordination", desc: "Become more comfortable controlling your body in the air, changing direction, absorbing contact, and finishing creatively." },
  { title: "Mobility & Movement Preparation", desc: "Learn dynamic warmups, mobility work, activation exercises, and movement preparation that help your body perform." },
  { title: "Strength & Power Foundations", desc: "Develop basketball-specific strength and power principles that support explosiveness and athletic performance." },
];

const DUNK_PROGRESSION = [
  "Rim Touch",
  "Consistent Rim Finishes",
  "One-Hand Dunks",
  "Two-Hand Dunks",
  "Off-One / Off-Two Foot Finishes",
  "Advanced Dunk Progressions",
];

const CHALLENGE_DIVISIONS = [
  { label: "Recreational Adults", color: "#1686ff" },
  { label: "College Players", color: "#f59e0b" },
  { label: "Competitive / Semi-Pro", color: "#ef4444" },
  { label: "Pro", color: "#a3a3a3" },
];

const CHALLENGE_APPLICATION_FIELDS = [
  "Age", "Height", "Weight", "Basketball experience", "Current playing level", "City", "Instagram (optional)", "Why you want the challenge",
];

// Trimmed to the site's three specialty programs — Sharpshooter, Athleticism,
// and the 1v1 Challenge — per Tracy's 2026-08-19 direction. Youth/Private/
// Small Group/Hoop/Train-With-MØDE and the general Performance/Wellness CTA
// were removed along with their pricing section (see below).
const CTA_BUTTONS = [
  { label: "I WANT TO CHALLENGE MØDE", href: "/performance-inquiry/challenge" },
  { label: "I WANT TO SHARPEN MY SHOT", href: PERFORMANCE_BOOKING_LINKS.sharpshooter },
  { label: "I WANT TO BUILD MY ATHLETICISM", href: PERFORMANCE_BOOKING_LINKS.athleticism },
];

const FAQ = [
  {
    q: "What ages and skill levels do you train?",
    a: "All ages and skill levels — Sharpshooter MØDE and MØDE Athleticism are built around each player's current ability, and the 1v1 Challenge is open to a range of divisions from recreational to pro.",
  },
  {
    q: "Where are sessions held?",
    a: "MØDE Performance is based in Austin, Texas, with access to local training locations. Sessions can also be requested in other cities as MØDE travels and expands — see the Request My City option.",
  },
  {
    q: "Do I need basketball experience?",
    a: "No. Sessions are built around each participant's current skill level, goals, and comfort with the game.",
  },
  {
    q: "How do I book?",
    a: "Choose your MØDE — Sharpshooter, Athleticism, or the 1v1 Challenge — select an available time, and confirm the booking with the required payment or deposit. Requests for other cities and Flex Sessions are inquiry-based for now.",
  },
  {
    q: "What is the 1v1 Challenge?",
    a: "A competitive one-on-one basketball series against Mo — first to 7, 11, 15, or a best-of series, your choice. It's built for hoopers who want to test their game and see how they perform under pressure, not a traditional training session. Filmed highlights are optional and require your consent.",
  },
];

const BOOKING_STEPS = [
  { title: "Choose your MØDE", desc: "Sharpshooter MØDE, MØDE Athleticism, the 1v1 Challenge, or a City Request." },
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
      {/* HERO — full 100vh, vertically centered, full-bleed video.
          PLACEHOLDER VIDEO (2026-07-23): free-license Mixkit stock clip
          ("Man bouncing a basketball ball," commercial-use permitted under
          the Mixkit Stock Video Free License — https://mixkit.co/free-stock-video/man-bouncing-a-basketball-ball-2272/),
          saved locally at /public/videos/hero-placeholder.mp4. Swap for real
          MØDE footage once Mo's original camera-roll clips or the
          "My Movie 2.mov" file get reviewed and edited (see Section 5e in
          PROJECT_CHECKLIST.md). No poster image here on purpose — Mo's real
          photo cutting to a stock video of someone else would briefly read
          as "this is Mo," which is misleading. A neutral dark gradient
          (matching the site's void-black/graphite palette) shows instead
          while the clip loads. */}
      <section
        className="relative h-screen overflow-hidden"
        style={{ background: "linear-gradient(160deg, #171717 0%, #050505 100%)" }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/hero-placeholder.mp4" type="video/mp4" />
        </video>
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
            at every level. Based in Austin, Texas — and expanding.
          </p>

          <div className="mt-[26px] flex flex-wrap items-center gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-[30px] py-3.5 font-display text-[13px] font-semibold tracking-[0.2em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              TRAIN BASKETBALL
            </a>
            <TLink
              href="/performance-inquiry/challenge"
              className="rounded-full border px-[24px] py-3.5 font-display text-[12px] font-semibold tracking-[0.17em] text-electric-white transition-colors hover:border-[#f5a623]/70 hover:text-[#f5a623]"
              style={{ borderColor: "rgba(245,166,35,0.5)", background: "rgba(245,166,35,0.08)" }}
            >
              1V1 CHALLENGE
            </TLink>
          </div>
        </div>

        <CornerTag text="03 / THE PERFORMANCE REALM" />
      </section>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-24 px-4 py-24 text-center sm:px-[6vw] sm:py-[120px]">
        {/* SHARPSHOOTER MØDE — specialty pathway, new 2026-07-23 */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            01 / SHARPSHOOTER MØDE
          </span>

          {/* Video-backed intro panel — same "media background + frosted
              nested panel" language as 1v1, using a commercially-licensed
              placeholder shooting clip (swap for real MØDE footage later).
              No Mo-photo poster here either, same reasoning as the hero. */}
          <div
            className="relative mt-6 w-full overflow-hidden rounded-3xl border border-white/10"
            style={{ background: "linear-gradient(160deg, #171717 0%, #050505 100%)" }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src="/videos/sharpshooter-placeholder.mp4" type="video/mp4" />
            </video>
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(5,5,5,.92) 0%, rgba(5,5,5,.72) 45%, rgba(5,5,5,.3) 100%), linear-gradient(180deg, rgba(5,5,5,.15) 0%, rgba(5,5,5,.5) 100%)",
              }}
            />
            <div className="relative z-10 max-w-[640px] px-6 py-10 sm:px-9 sm:py-12">
              <h2
                className="font-display font-bold text-electric-white"
                style={{ fontSize: "clamp(28px, 4.5vw, 44px)" }}
              >
                Sharpen your shot. Find your spots. Become a threat.
              </h2>
              <p className="mt-4 font-body text-[14.5px] leading-[1.7] text-electric-white/80">
                Sharpshooter MØDE is specialized basketball development
                focused on helping players become more confident, efficient,
                and dangerous scorers. Built from real collegiate playing
                experience and years of competing in high-level basketball
                environments, training focuses on developing a repeatable
                shot, game-ready footwork, scoring confidence, basketball IQ,
                and the discipline required to perform under pressure.
              </p>
            </div>
          </div>

          <div className="mt-9">
            <div className="mb-4 font-display text-xs font-semibold tracking-[0.25em] text-electric-white/40">
              WHAT WE SHARPEN
            </div>
            <AnimatedFeatureGrid items={SHARPSHOOTER_FEATURES} accent={ACCENT} />
          </div>

          <blockquote
            className="mt-9 py-2 pl-7"
            style={{ borderLeft: `2px solid ${ACCENT}` }}
          >
            <p className="m-0 font-body text-[17px] italic leading-[1.55] text-electric-white/90">
              &ldquo;Identify the target. Sharpen your craft. Trust your
              preparation. Execute.&rdquo;
            </p>
            <footer className="mt-3 font-body text-[13px] not-italic leading-[1.6] text-electric-white/55">
              Being a sharpshooter goes beyond making shots — it means
              developing precision, discipline, confidence, and the ability
              to execute when your opportunity appears.
            </footer>
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={PERFORMANCE_BOOKING_LINKS.sharpshooter}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-7 py-3.5 font-display text-[12.5px] font-semibold tracking-[0.18em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              ENTER SHARPSHOOTER MØDE
            </a>
            <a
              href={PERFORMANCE_BOOKING_LINKS.sharpshooter}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/25 px-7 py-3.5 font-display text-[12.5px] font-semibold tracking-[0.18em] text-electric-white transition-colors hover:border-white/60"
            >
              BOOK SHOOTING TRAINING
            </a>
          </div>
        </Reveal>

        {/* MØDE ATHLETICISM — specialty pathway, new 2026-07-23 */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            02 / MØDE ATHLETICISM
          </span>

          {/* Video-backed intro panel, matching the Sharpshooter section
              above — commercially-licensed placeholder slam-dunk clip. */}
          <div
            className="relative mt-6 w-full overflow-hidden rounded-3xl border border-white/10"
            style={{ background: "linear-gradient(160deg, #171717 0%, #050505 100%)" }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src="/videos/athleticism-placeholder.mp4" type="video/mp4" />
            </video>
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(5,5,5,.92) 0%, rgba(5,5,5,.72) 45%, rgba(5,5,5,.3) 100%), linear-gradient(180deg, rgba(5,5,5,.15) 0%, rgba(5,5,5,.5) 100%)",
              }}
            />
            <div className="relative z-10 max-w-[640px] px-6 py-10 sm:px-9 sm:py-12">
              <h2
                className="font-display font-bold text-electric-white"
                style={{ fontSize: "clamp(28px, 4.5vw, 44px)" }}
              >
                Build your bounce. Move better. Play above the rim.
              </h2>
              <p className="mt-4 font-body text-[14.5px] leading-[1.7] text-electric-white/80">
                MØDE Athleticism is designed to help basketball players
                become more explosive, coordinated, powerful, and confident
                athletes. Drawing from his own experience as a 6&apos;2&quot;
                athlete capable of explosive and advanced dunks, Mo helps
                players understand the mechanics, preparation, and
                progressive training behind jumping higher, moving more
                efficiently, and becoming more dynamic on the court. Every
                athlete develops differently — the goal is to help you
                maximize your individual athletic potential safely and
                progressively.
              </p>
            </div>
          </div>

          <div className="mt-9">
            <div className="mb-4 font-display text-xs font-semibold tracking-[0.25em] text-electric-white/40">
              WHAT WE DEVELOP
            </div>
            <AnimatedFeatureGrid items={ATHLETICISM_FEATURES} accent={ACCENT} />
          </div>

          <div
            className="mt-9 rounded-2xl border px-6 py-7 sm:px-8"
            style={{ borderColor: "rgba(245,166,35,0.22)", background: "rgba(245,166,35,0.04)" }}
          >
            <div className="font-display text-xs font-semibold tracking-[0.25em] text-electric-white/40">
              DUNK DEVELOPMENT
            </div>
            <p className="mt-3 max-w-[600px] font-body text-[13px] leading-[1.6] text-electric-white/60">
              For athletes working toward playing above the rim, training
              can include progressive dunk development based on current
              ability. Training is individualized based on age, athletic
              ability, movement quality, and current jumping level.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-3">
              {DUNK_PROGRESSION.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <span
                    className="rounded-full border px-4 py-1.5 font-display text-[11px] font-semibold tracking-[0.05em] text-electric-white/85"
                    style={{ borderColor: "rgba(245,166,35,0.35)", background: "rgba(245,166,35,0.08)" }}
                  >
                    {step}
                  </span>
                  {i < DUNK_PROGRESSION.length - 1 && (
                    <span style={{ color: ACCENT }} className="text-sm">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <p className="mt-8 max-w-[640px] font-body text-[14.5px] italic leading-[1.7] text-electric-white/70">
            We&apos;re not chasing random exercises. We&apos;re building an
            athlete who can move, jump, react, and perform when it matters.
            Build the body. Develop the bounce. Trust your athleticism.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={PERFORMANCE_BOOKING_LINKS.athleticism}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-7 py-3.5 font-display text-[12.5px] font-semibold tracking-[0.18em] transition-colors hover:bg-electric-white"
              style={{ background: ACCENT, color: "#050505" }}
            >
              UNLOCK YOUR ATHLETICISM
            </a>
            <a
              href={PERFORMANCE_BOOKING_LINKS.athleticism}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/25 px-7 py-3.5 font-display text-[12.5px] font-semibold tracking-[0.18em] text-electric-white transition-colors hover:border-white/60"
            >
              BOOK ATHLETICISM TRAINING
            </a>
          </div>
        </Reveal>

        {/* 1V1 WITH MØDE — full-bleed photo section, breaks the flat-card
            rhythm of the sections around it. Frosted panels nest inside the
            photo instead of the usual plain dark card. */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            03 / 1V1 WITH MØDE
          </span>

          <div className="relative mt-6 w-full overflow-hidden rounded-3xl border border-white/10">
            <Image
              src="/images/1v1-mode.jpg"
              alt="Mo Niang with the ball during a college game"
              fill
              sizes="(min-width: 1024px) 1000px, 100vw"
              className="object-cover"
              style={{ objectPosition: "center 20%" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(5,5,5,.1) 0%, rgba(5,5,5,.45) 55%, rgba(5,5,5,.88) 100%), linear-gradient(90deg, rgba(5,5,5,.55) 0%, rgba(5,5,5,.1) 45%)",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 gap-5 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6 lg:p-10">
              <div className="rounded-2xl border border-white/15 bg-black/55 px-6 py-7 backdrop-blur-md sm:px-8 sm:py-8">
                <h2
                  className="font-display font-bold text-electric-white"
                  style={{ fontSize: "clamp(28px, 4.5vw, 44px)" }}
                >
                  MØDE 1v1 Challenge
                </h2>
                <p className="mt-4 max-w-[520px] font-body text-[14.5px] leading-[1.7] text-electric-white/80">
                  Think you can beat me? Apply below. Not every matchup is
                  accepted — matchups are selected to create a competitive,
                  entertaining, and safe experience for everyone involved.
                </p>

                <h3 className="mt-7 font-display text-lg font-bold text-electric-white">Divisions</h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {CHALLENGE_DIVISIONS.map((division) => (
                    <div key={division.label} className="flex items-center gap-2.5 font-body text-[13px] text-electric-white/80">
                      <span className="h-3 w-3 rounded-full" style={{ background: division.color, boxShadow: `0 0 12px ${division.color}` }} />
                      {division.label}
                    </div>
                  ))}
                </div>

                <div className="mt-7 border-t border-white/15 pt-6">
                  <h3 className="font-display text-lg font-bold text-electric-white">Booking application</h3>
                  <p className="mt-2 font-body text-[13px] text-electric-white/65">Before payment, applicants submit:</p>
                  <div className="mt-3 grid gap-x-5 gap-y-1 sm:grid-cols-2">
                    {CHALLENGE_APPLICATION_FIELDS.map((field) => (
                      <p key={field} className="font-body text-[13px] leading-relaxed text-electric-white/80">{field}</p>
                    ))}
                  </div>
                  <p className="mt-4 font-body text-[13px] leading-relaxed text-electric-white/65">MØDE will approve or decline the matchup before payment is collected.</p>
                </div>
              </div>

              <div
                className="flex flex-col rounded-2xl border px-7 py-8 backdrop-blur-md"
                style={{ borderColor: "rgba(245,166,35,0.4)", background: "rgba(20,14,4,0.72)" }}
              >
                <span
                  className="font-display text-xs font-bold tracking-[0.15em]"
                  style={{ color: ACCENT }}
                >
                  MØDE 1v1 EXPERIENCE
                </span>
                <div className="mt-3 font-display text-[32px] font-bold leading-tight text-electric-white">
                  $200 <span className="text-lg text-electric-white/60">(winner takes $400)</span>
                </div>
                <p className="mt-3 font-body text-[13px] leading-[1.6] text-electric-white/70">
                  This isn&apos;t just a game. It&apos;s a full MØDE experience.
                </p>
                <ul className="mt-5 space-y-2 font-body text-[13px] leading-relaxed text-electric-white/80">
                  {['1v1 challenge', 'Film / highlight clips', 'Meet & greet', 'Basketball conversation', 'Photos', 'Social media feature (optional)'].map((item) => <li key={item}>• {item}</li>)}
                </ul>
                <Link
                  href="/performance-inquiry/challenge"
                  className="mt-6 inline-block w-fit rounded-full px-7 py-3 font-display text-[12px] font-semibold tracking-[0.18em] transition-colors hover:bg-electric-white"
                  style={{ background: ACCENT, color: "#050505" }}
                >
                  APPLY FOR THE CHALLENGE →
                </Link>

                <p className="mt-6 font-body text-[12px] leading-relaxed text-electric-white/55">
                  MØDE Performance reserves the right to approve, decline, or reschedule any matchup based on experience level, safety, competitive balance, and content considerations. If a matchup isn&apos;t accepted, no payment is collected (or a full refund is issued if applicable).
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* HOW BOOKING WORKS */}
        <Reveal className="w-full text-left">
          <span
            className="font-display text-xs font-semibold tracking-[0.35em]"
            style={{ color: ACCENT }}
          >
            04 / HOW BOOKING WORKS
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
            05 / BOOK YOUR MØDE
          </span>
          <h2
            className="mt-2.5 font-display font-bold text-electric-white"
            style={{ fontSize: "clamp(32px, 5.5vw, 58px)" }}
          >
            What are you here for?
          </h2>

          <div className="mt-9 flex flex-wrap gap-3">
            {CTA_BUTTONS.map((button) => {
              const className = "rounded-full border px-6 py-3 font-display text-[12px] font-semibold tracking-[0.15em] text-electric-white transition-all duration-200 hover:-translate-y-0.5";
              const style = { borderColor: "rgba(245,166,35,0.5)", background: "rgba(245,166,35,0.14)" };

              return button.href.startsWith("/") ? (
                <Link key={button.label} href={button.href} className={className} style={style}>
                  {button.label} →
                </Link>
              ) : (
                <a key={button.label} href={button.href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
                  {button.label} →
                </a>
              );
            })}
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
              workouts, evening adult hoop sessions, film breakdowns, and
              other custom requests.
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
            06 / FAQ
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
