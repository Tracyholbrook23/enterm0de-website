"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { playTone } from "../lib/audio";
import { useMotion } from "../components/motion/MotionProvider";
import { PERFORMANCE_BOOKING_LINKS } from "./booking-links";

const ACCENT = "#f5a623";
const GRAPHITE = "#171717";
const TILT_MAX_DEG = 8;

/** Same touch-safe hover gate used on the Trading page's ChooseYourPath
 * cards — real mouse/trackpad devices get the cursor-tilt, touch devices
 * never enter the hover state so cards stay flat and links tap normally. */
function useCanHover() {
  const [canHover, setCanHover] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(hover: hover) and (pointer: fine)").matches
      : false,
  );
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const handler = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return canHover;
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h,
    16,
  );
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgba(hex: string, a: number) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

type Tier = {
  bookingUrl: string;
  num: string;
  title: string;
  blurb: string;
  price: string;
  priceNote?: string;
  duration?: string;
  features: string[];
};

// Pricing + copy sourced directly from Mo's "M0DE Performance" doc (shared
// 2026-07-20). Launch pricing — treat as subject to change once real demand
// comes in, per his own "launch recommendation" notes in the doc.
//
// Split into PRIMARY_TIERS and SECONDARY_TIERS per Mo's own "Positioning"
// section in that doc: "MØDE Performance should not launch as a giant menu
// of unrelated services. Publicly lead with four clear doors: 1. Youth
// Groups, 2. Private Development, 3. Hoop With MØDE, 4. Worldwide Booking."
// Worldwide Booking already has its own section further down the page, so
// the three "doors" that belong in this pricing grid are Youth/Private/Hoop
// With MØDE — Small Group MØDE and Train With MØDE still exist and still
// book, they just don't need equal visual weight.
const PRIMARY_TIERS: Tier[] = [
  {
    bookingUrl: PERFORMANCE_BOOKING_LINKS.youth,
    num: "01",
    title: "Youth MØDE",
    blurb: "Group Basketball Development — the flagship scalable experience for kids and developing athletes.",
    price: "$30",
    priceNote: "per athlete drop-in · $100 for a 4-session pack",
    duration: "~60–75 min · 6–10 athletes per group",
    features: [
      "Shooting mechanics & ball handling",
      "Finishing, footwork & defense",
      "Basketball IQ & decision-making",
      "Competitive games, coordination & confidence",
    ],
  },
  {
    bookingUrl: PERFORMANCE_BOOKING_LINKS.private,
    num: "02",
    title: "Private MØDE",
    blurb: "1-on-1 personalized development built around the athlete's goals and current needs.",
    price: "$75",
    priceNote: "per session · $260 for a 4-session development pack",
    duration: "~60–75 min",
    features: [
      "Shooting, handles, finishing & footwork",
      "Game moves, conditioning & basketball IQ",
      "Confidence & film concepts",
      "Personalized drills you can keep using after the session",
    ],
  },
  {
    bookingUrl: PERFORMANCE_BOOKING_LINKS.hoop,
    num: "03",
    title: "Hoop With MØDE",
    blurb: "Not everybody wants a traditional trainer — sometimes you just want to hoop with somebody who can really hoop.",
    price: "$50",
    priceNote: "per person, per session",
    features: [
      "Get shots up, play 1-on-1, run creative shooting games",
      "Work through real game situations",
      "Compete through drills, talk hoops, try moves",
      "You don't have to be trying to go pro to enter MØDE",
    ],
  },
];

type SecondaryTier = {
  bookingUrl: string;
  title: string;
  blurb: string;
  price: string;
  priceNote: string;
};

const SECONDARY_TIERS: SecondaryTier[] = [
  {
    bookingUrl: PERFORMANCE_BOOKING_LINKS.smallGroup,
    title: "Small Group MØDE",
    blurb: "For 2–4 teammates, siblings, or friends who want more individual attention than a large group.",
    price: "$45",
    priceNote: "per athlete, per session",
  },
  {
    bookingUrl: PERFORMANCE_BOOKING_LINKS.training,
    title: "Train With MØDE",
    blurb: "For athletes or hoopers who specifically want structured improvement between sessions.",
    price: "$75",
    priceNote: "per session · personalized packages available",
  },
];

function TierCard({ tier, i }: { tier: Tier; i: number }) {
  const [fx, setFx] = useState({ rx: 0, ry: 0, mx: 150, my: 150, hover: false });
  const { boldness } = useMotion();
  const canHover = useCanHover();

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const deg = TILT_MAX_DEG * boldness;
    setFx({
      rx: -((my - cy) / cy) * deg,
      ry: ((mx - cx) / cx) * deg,
      mx,
      my,
      hover: true,
    });
  };
  const handleLeave = () => {
    if (!canHover) return;
    setFx((prev) => ({ ...prev, rx: 0, ry: 0, hover: false }));
  };
  const handleEnter = () => {
    if (!canHover) return;
    playTone(560 + i * 60, 0.06, 0.045);
  };

  const glowBackground = `radial-gradient(280px circle at ${fx.mx}px ${fx.my}px, ${rgba(ACCENT, 0.3)}, transparent 60%)`;

  const cardStyle: CSSProperties = {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    borderRadius: 20,
    border: `1px solid ${fx.hover ? ACCENT : rgba(ACCENT, 0.25)}`,
    background: `radial-gradient(circle at 30% 0%, ${rgba(ACCENT, fx.hover ? 0.14 : 0.06)}, transparent 70%), linear-gradient(160deg, rgba(255,255,255,.035), rgba(255,255,255,0)), ${GRAPHITE}`,
    boxShadow: fx.hover ? `0 0 0 1px ${rgba(ACCENT, 0.3)} inset` : "none",
    transform: `perspective(1000px) rotateX(${fx.rx}deg) rotateY(${fx.ry}deg) translateZ(${fx.hover ? 12 : 0}px) scale(${fx.hover ? 1.012 : 1})`,
    transition:
      "transform 0.2s cubic-bezier(.2,.8,.2,1), box-shadow 0.3s ease, border-color 0.3s ease",
  };

  return (
    <a
      href={tier.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={handleEnter}
      style={cardStyle}
      className="px-7 py-8 text-left sm:px-8"
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: glowBackground,
          opacity: fx.hover ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: fx.hover
            ? `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`
            : "rgba(255,255,255,0.1)",
          boxShadow: fx.hover ? `0 0 16px ${ACCENT}` : "none",
          transition: "background 0.3s ease, box-shadow 0.3s ease",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }} className="flex flex-1 flex-col">
        <div className="mb-3 flex items-center gap-2.5">
          <span
            className="font-display text-xs font-bold tracking-[0.15em]"
            style={{ color: ACCENT }}
          >
            {tier.num}
          </span>
          <h3 className="font-display text-lg font-bold text-electric-white sm:text-xl">
            {tier.title}
          </h3>
        </div>

        <p className="font-body text-[13.5px] leading-[1.6] text-electric-white/70">
          {tier.blurb}
        </p>

        <div className="mt-5 font-display text-[38px] font-bold leading-none text-electric-white">
          {tier.price}
        </div>
        {tier.priceNote && (
          <div className="mt-1.5 font-body text-[12.5px] text-electric-white/50">
            {tier.priceNote}
          </div>
        )}
        {tier.duration && (
          <div className="mt-0.5 font-body text-[12.5px] text-electric-white/40">
            {tier.duration}
          </div>
        )}

        <div className="my-5 h-px" style={{ background: rgba(ACCENT, 0.2) }} />

        <div className="mb-5 flex flex-1 flex-col gap-2.5">
          {tier.features.map((feature) => (
            <div key={feature} className="flex items-start gap-2.5">
              <span
                className="mt-[3px] flex h-4 w-4 flex-none items-center justify-center rounded-full border text-[9px]"
                style={{ borderColor: ACCENT, color: ACCENT }}
              >
                ✓
              </span>
              <p className="m-0 font-body text-[13.5px] leading-[1.55] text-electric-white/70">
                {feature}
              </p>
            </div>
          ))}
        </div>

        <span
          className="inline-block w-fit border-b pb-1 font-display text-[12px] font-bold tracking-[0.18em]"
          style={{ color: ACCENT, borderColor: rgba(ACCENT, 0.5) }}
        >
          BOOK YOUR MØDE →
        </span>
      </div>
    </a>
  );
}

function SecondaryRow({ tier }: { tier: SecondaryTier }) {
  return (
    <a
      href={tier.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-3 rounded-xl border px-6 py-5 transition-all duration-200 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
      style={{ borderColor: rgba(ACCENT, 0.2), background: rgba(ACCENT, 0.04) }}
    >
      <div>
        <h4 className="font-display text-[15px] font-bold text-electric-white">
          {tier.title}
        </h4>
        <p className="mt-1 font-body text-[13px] leading-[1.5] text-electric-white/65">
          {tier.blurb}
        </p>
      </div>
      <div className="flex flex-none items-center gap-5">
        <div className="text-left sm:text-right">
          <div className="font-display text-xl font-bold text-electric-white">
            {tier.price}
          </div>
          <div className="font-body text-[11px] text-electric-white/45">
            {tier.priceNote}
          </div>
        </div>
        <span
          className="flex-none font-display text-xs font-bold tracking-[0.1em] transition-transform duration-200 group-hover:translate-x-1"
          style={{ color: ACCENT }}
        >
          BOOK →
        </span>
      </div>
    </a>
  );
}

export default function CoreExperiences() {
  return (
    <div>
      <div
        className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        style={{ perspective: 800 }}
      >
        {PRIMARY_TIERS.map((tier, i) => (
          <TierCard key={tier.title} tier={tier} i={i} />
        ))}
      </div>

      <div className="mt-9">
        <div className="mb-4 font-display text-xs font-semibold tracking-[0.25em] text-electric-white/40">
          ALSO AVAILABLE
        </div>
        <div className="flex flex-col gap-3">
          {SECONDARY_TIERS.map((tier) => (
            <SecondaryRow key={tier.title} tier={tier} />
          ))}
        </div>
      </div>
    </div>
  );
}
