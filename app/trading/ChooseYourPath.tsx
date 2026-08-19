"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { playTone } from "../lib/audio";
import { useMotion } from "../components/motion/MotionProvider";

const ACCENT = "#22d3ee";
const GRAPHITE = "#171717";
const TILT_MAX_DEG = 8;

/** True only for devices that can genuinely hover with a precise pointer
 * (a real mouse/trackpad). Touch devices report a synthetic "hover" on the
 * first tap, which was making the cursor-tilt effect below get stuck
 * mid-rotation on mobile after tapping a card. Starts false (no tilt) and
 * flips on after mount once we can check — avoids ever enabling the buggy
 * touch-hover path. */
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

type PathLink = {
  label: string;
  href: string;
};

type PathCard = {
  title: string;
  description: string;
  links: PathLink[];
  disclosure?: string;
  /** Full-bleed background photo, shown with the same photo + bottom-scrim
   * treatment as the 1House Lanes cards. */
  image?: string;
  /** Short promo callout rendered as a pill badge (e.g. a broker deposit
   * bonus). Optional — only the GenesisFX card uses this right now. */
  promo?: string;
};

// Order + copy per Mo's direct feedback (forwarded 2026-07-20): this reads
// as a sequential walkthrough ("Step 1 → Step 5"), not a grid of parallel
// options — the step number is generated from array position below, so
// reordering this list is all it takes to renumber the cards.
const PATHS: PathCard[] = [
  {
    title: "Enter the MØDE Locker Room",
    description:
      "The main gateway into your community. Connect with MØDE, follow Mo's trading journey, tap into market conversations, opportunities, accountability, and community updates. Available on Telegram and Instagram.",
    links: [
      { label: "LOCKER ROOM ON TELEGRAM", href: "https://t.me/+6iX1QV2YRTg4ZjM5" },
      {
        label: "LOCKER ROOM ON INSTAGRAM",
        href: "https://www.instagram.com/channel/Abbx9ZX8sbXKt5qz/",
      },
    ],
    image: "/images/path-lockerroom.jpg",
  },
  {
    title: "Open a Free GenesisFX Account",
    description:
      "Open a free individual account with the broker Mo is partnered with and uses within his trading ecosystem. New qualifying accounts can also claim a 200% first-deposit bonus — deposit $1,000 and receive $3,000 in trading margin. Opening an account is free; trading requires funded capital and involves risk.",
    links: [
      {
        label: "OPEN A FREE ACCOUNT",
        href: "https://dashboard.genesisfxmarkets.com/auth/register?promo=MO/TRU",
      },
    ],
    promo: "200% FTD BONUS",
    disclosure:
      "Mo/MØDE has a partnership relationship with GenesisFX and may receive compensation based on qualifying activity. The 200% first-deposit bonus is provided directly by GenesisFX and is subject to their bonus terms, eligibility requirements, and any conditions attached to withdrawing bonus funds. Opening an account does not guarantee trading results. Trading involves substantial risk of loss.",
    image: "/images/path-genesisfx.jpg",
  },
  {
    title: "Join Money Printers",
    description:
      "Join the trading community Mo is personally plugged into — for free. Connect with other traders, exchange ideas, stay around the market, and learn within the community environment.",
    links: [
      {
        label: "1HOUSE RESULTS — TRADE IDEAS & LIVE CALLS",
        href: "https://t.me/+jspuXe9eL_oxZjIx",
      },
      {
        label: "MONEY PRINTERS TEAM CHAT",
        href: "https://t.me/+aNI4wgxBh2NmNzhh",
      },
    ],
    image: "/images/path-money-printers.jpg",
  },
  {
    title: "Schedule a Free Call with MØDE",
    description:
      "Got questions on setting up your broker, how Money Printers works, or how to actually execute trades? Book a free call with Mo directly and get them answered.",
    links: [
      {
        label: "SCHEDULE A FREE CALL",
        href: "https://calendly.com/mo-enterm0de/m0de-consultation",
      },
    ],
    image: "/images/mo-headshot.jpg",
  },
  {
    title: "Learn Alongside Mo",
    description:
      "Want deeper education? Access the broader educational ecosystem Mo studies within, including experienced traders and educators across multiple markets.",
    links: [
      {
        label: "EXPLORE TRADING EDUCATION",
        href: "https://subscribe.1houseglobal.com/moniang",
      },
    ],
    image: "/images/trading-chart-1.jpg",
  },
];

/** Card with the same cursor-tilt + spotlight-glow interaction as the
 * homepage dimension cards (`DimensionCard`): 3D tilt toward the cursor,
 * a radial glow that follows the mouse, an accent top bar that lights up
 * on hover, and a quiet hover tone. Unlike `DimensionCard`, this isn't a
 * single link — each card can hold multiple CTA links — so the tilt/glow
 * lives on a wrapping div instead of the anchor itself. */
function PathCardTile({
  card,
  i,
  className,
}: {
  card: PathCard;
  i: number;
  className?: string;
}) {
  const [fx, setFx] = useState({ rx: 0, ry: 0, mx: 150, my: 150, hover: false });
  const { boldness } = useMotion();
  const canHover = useCanHover();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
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
    playTone(560 + i * 70, 0.06, 0.045);
  };

  const glowBackground = `radial-gradient(280px circle at ${fx.mx}px ${fx.my}px, ${rgba(ACCENT, 0.35)}, transparent 60%)`;

  // Photo cards: same full-bleed photo + bottom-anchored text treatment as
  // the 1House Lanes cards (Image `fill` + a mostly-neutral top-to-bottom
  // gradient that's light at the top so the photo actually reads, dark at
  // the bottom for text contrast) — plus the cursor-tilt/spotlight/top-bar
  // interaction shared with the homepage dimension cards.
  const flatBg = `radial-gradient(circle at 30% 10%, ${rgba(ACCENT, fx.hover ? 0.16 : 0.08)}, transparent 70%), linear-gradient(160deg, rgba(255,255,255,.035), rgba(255,255,255,0)), ${GRAPHITE}`;

  const cardStyle: CSSProperties = {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    minHeight: card.image ? "clamp(300px, 34vw, 380px)" : undefined,
    overflow: "hidden",
    borderRadius: 20,
    border: `1px solid ${fx.hover ? ACCENT : rgba(ACCENT, 0.3)}`,
    background: card.image ? GRAPHITE : flatBg,
    boxShadow: fx.hover ? `0 0 0 1px ${rgba(ACCENT, 0.3)} inset` : "none",
    transform: `perspective(1000px) rotateX(${fx.rx}deg) rotateY(${fx.ry}deg) translateZ(${fx.hover ? 14 : 0}px) scale(${fx.hover ? 1.015 : 1})`,
    transition:
      "transform 0.2s cubic-bezier(.2,.8,.2,1), box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease",
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={handleEnter}
      className={className}
      style={cardStyle}
    >
      {card.image && (
        <>
          <Image
            src={card.image}
            alt=""
            fill
            sizes="(max-width: 640px) 90vw, 45vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(180deg, rgba(5,5,5,${fx.hover ? 0.1 : 0.18}) 0%, rgba(5,5,5,${fx.hover ? 0.55 : 0.65}) 55%, rgba(5,5,5,${fx.hover ? 0.9 : 0.96}) 100%)`,
              transition: "background 0.3s ease",
            }}
          />
        </>
      )}

      {/* cursor-tracking spotlight */}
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
      {/* accent top bar */}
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

      <div
        style={{ position: "relative", zIndex: 1 }}
        className="flex flex-1 flex-col px-7 py-8 sm:px-9 sm:py-9"
      >
        <div className="mb-5 inline-flex w-fit items-center gap-3">
          <div
            className="flex h-12 w-12 flex-none items-center justify-center rounded-full font-display text-xl font-bold"
            style={{ background: ACCENT, color: "#050505" }}
          >
            {i + 1}
          </div>
          <span
            className="font-display text-sm font-bold tracking-[0.25em]"
            style={{ color: ACCENT, textShadow: "0 2px 10px rgba(0,0,0,0.85)" }}
          >
            STEP {i + 1}
          </span>
          {card.promo && (
            <span
              className="rounded-full px-3 py-1 font-display text-[11px] font-bold tracking-[0.1em]"
              style={{ background: ACCENT, color: "#050505" }}
            >
              {card.promo}
            </span>
          )}
        </div>

        {/* On photo cards, push title/description down to the dark bottom
         * third of the gradient where text stays legible — the badge above
         * sits over the brighter, more-visible part of the photo, same as
         * the numbers on the Lanes cards. */}
        {card.image && <div className="flex-1" />}

        {card.image ? (
          // Frosted panel behind the title/description — the gradient alone
          // isn't reliably dark enough over busy/light photos (e.g. the
          // GenesisFX graphic), so this guarantees contrast regardless of
          // what's in the photo underneath.
          <div className="rounded-xl bg-black/55 px-4 py-3.5 backdrop-blur-md">
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              {card.title}
            </h3>
            <p className="mt-2.5 font-body text-[14.5px] leading-[1.65] text-white/90">
              {card.description}
            </p>
          </div>
        ) : (
          <>
            <h3 className="font-display text-xl font-bold text-electric-white sm:text-2xl">
              {card.title}
            </h3>
            <p className="mt-3 flex-1 font-body text-[14.5px] leading-[1.65] text-electric-white/80">
              {card.description}
            </p>
          </>
        )}

        <div className="mt-4 flex flex-col gap-2.5">
          {card.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => playTone(720, 0.05, 0.035)}
              className="group/link flex w-full items-center justify-between gap-3 rounded-xl border border-[#22d3ee]/50 bg-[#22d3ee]/10 px-4 py-3 font-display text-[12.5px] font-semibold tracking-[0.06em] text-[#22d3ee] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22d3ee] hover:bg-[#22d3ee] hover:text-[#050505] hover:shadow-[0_10px_24px_-10px_rgba(34,211,238,0.6)]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="flex-none transition-transform duration-200 group-hover/link:translate-x-1"
              >
                →
              </span>
            </a>
          ))}
        </div>

        {card.disclosure &&
          (card.image ? (
            <div className="mt-4 rounded-lg bg-black/50 px-3.5 py-3 backdrop-blur-sm">
              <p className="font-body text-[11.5px] leading-relaxed text-white/70">
                {card.disclosure}
              </p>
            </div>
          ) : (
            <p className="mt-6 font-body text-[11.5px] leading-relaxed text-electric-white/50">
              {card.disclosure}
            </p>
          ))}
      </div>
    </div>
  );
}

export default function ChooseYourPath() {
  return (
    <div
      className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2"
      style={{ perspective: 800 }}
    >
      {PATHS.map((card, i) => (
        <PathCardTile
          key={card.title}
          card={card}
          i={i}
          className={i === PATHS.length - 1 ? "sm:col-span-2" : undefined}
        />
      ))}
    </div>
  );
}
