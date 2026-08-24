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
   * bonus). Optional — only the LivvFX card uses this right now. */
  promo?: string;
};

// Order + copy per Mo's direct feedback (forwarded 2026-07-20): this reads
// as a sequential walkthrough ("Step 1 → Step 5"), not a grid of parallel
// options — the step number is generated from array position below, so
// reordering this list is all it takes to renumber the cards.
//
// 2026-08-24: Mo sent an updated 7-step onboarding script switching the
// partnered broker from GenesisFX to LivvFX and adding TradeLocker setup,
// pre-trade learning links, two more Telegram channels, and updated 1House
// TV pricing. Folded into the walkthrough below (GenesisFX card replaced
// outright per Tracy). NOT included: Mo's account-signup instruction to
// "use a private browser" and select "other" for country — that's telling
// visitors to work around the broker's own country/KYC screen, which reads
// as facilitating false information on a financial account application, so
// it's left out of the public copy. Flagged for Mo — see PROJECT_CHECKLIST.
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
    title: "Open a Free LivvFX Account",
    description:
      "Open a free individual account with LivvFX, the broker Mo is partnered with. New qualifying deposits into a Bonus account are matched 100% automatically. Opening an account is free; trading requires funded capital and involves risk.",
    links: [
      {
        label: "OPEN A FREE LIVVFX ACCOUNT",
        href: "https://members.livvfxtrading.com/client/register/6a6ad5a887709",
      },
    ],
    promo: "100% BONUS MATCH",
    disclosure:
      "Mo/MØDE has a partnership relationship with LivvFX and may receive compensation based on qualifying activity. The 100% bonus match is provided directly by LivvFX and is subject to their bonus terms, eligibility requirements, and any conditions attached to withdrawing bonus funds. Opening an account does not guarantee trading results. Trading involves substantial risk of loss.",
  },
  {
    title: "Set Up TradeLocker",
    description:
      "Once you're funded, download TradeLocker and connect it to your new account. On login, choose \"Broker/Prop,\" sign in with the same email and password as your LivvFX account, and set the server to LivvFX.",
    links: [
      {
        label: "GET TRADELOCKER",
        href: "https://tradelocker.com/trading-app/",
      },
    ],
  },
  {
    title: "Learn Before You Trade",
    description:
      "Walk through pairs, order types, and entry/exit basics before placing a live trade.",
    links: [
      { label: "TRADING BASICS — PART 1", href: "https://boards.com/a/WjO5O.g4sOqh" },
      { label: "TRADING BASICS — PART 2", href: "https://boards.com/a/WjO5O.TDWcFB" },
    ],
  },
  {
    title: "Join Money Printers",
    description:
      "Join the trading community Mo is personally plugged into — for free. Trade ideas, live calls, and direct access to the educators in Mo's corner, Richard \"POPS\" Hall and Arin Long.",
    links: [
      {
        label: "1HOUSE RESULTS — TRADE IDEAS & LIVE CALLS",
        href: "https://t.me/+jspuXe9eL_oxZjIx",
      },
      {
        label: "MONEY PRINTERS TEAM CHAT",
        href: "https://t.me/+aNI4wgxBh2NmNzhh",
      },
      {
        label: "MARKET BULLY CHAT — WITH POPS",
        href: "https://t.me/+lDDFpv_6goQ5ZTQx",
      },
      {
        label: "ARIN LONG TELEGRAM",
        href: "http://t.me/amcbyarinlong",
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
      "Want deeper education? 1House TV gets you in-depth training and live sessions with 7-8 figure day traders. Core plan is $99/month. The Partner plan — $199 first month, then $165/month — adds AI trading tools, scanners, and partner program access.",
    links: [
      {
        label: "EXPLORE TRADING EDUCATION",
        href: "https://subscribe.1houseglobal.com/moniang",
      },
    ],
    image: "/images/trading-chart-1.jpg",
  },
];

// 2026-08-24: restyled as a "bento grid" per Tracy — instead of every card
// being independently rounded, only the true outer corners of the whole
// grid get the big radius (40px); every interior seam stays at the smaller
// base radius (20px), so the 7 cards read as one big rounded block with
// cards cut out of it. Grid shape is 2-up for cards 0–5, then card 6 (the
// last) spans the full width as its own row — see `ChooseYourPath` below.
// Top-left corner belongs to card 0 on every layout. Top-right belongs to
// card 0 on mobile (single stacked column, card 0 owns the whole top edge)
// but to card 1 on `sm:`+ (two columns, card 1 owns the top-right cell) —
// that's the one corner that needs a breakpoint-specific class. Bottom-left
// and bottom-right both belong to the last card on every layout, since it's
// either the bottom of the stack (mobile) or its own full-width bottom row
// (`sm:`+).
function getCornerClasses(i: number, total: number): string {
  const isFirst = i === 0;
  const isSecond = i === 1;
  const isLast = i === total - 1;

  const tl = isFirst ? "rounded-tl-[40px]" : "rounded-tl-[20px]";
  const bl = isLast ? "rounded-bl-[40px]" : "rounded-bl-[20px]";
  const br = isLast ? "rounded-br-[40px]" : "rounded-br-[20px]";
  const tr = isFirst
    ? "rounded-tr-[40px] sm:rounded-tr-[20px]"
    : isSecond
      ? "rounded-tr-[20px] sm:rounded-tr-[40px]"
      : "rounded-tr-[20px]";

  return `${tl} ${tr} ${bl} ${br}`;
}

/** Card with the same cursor-tilt + spotlight-glow interaction as the
 * homepage dimension cards (`DimensionCard`): 3D tilt toward the cursor,
 * a radial glow that follows the mouse, an accent top bar that lights up
 * on hover, and a quiet hover tone. Unlike `DimensionCard`, this isn't a
 * single link — each card can hold multiple CTA links — so the tilt/glow
 * lives on a wrapping div instead of the anchor itself.
 *
 * Photo cards use a bento-style layered look: a fixed-height photo crop on
 * top, then a frosted glass content panel pulled up over the bottom of the
 * photo with a negative margin. The panel's height is intentionally auto
 * (not fixed) — Money Printers alone has 4 link buttons, so a fixed height
 * tuned for the shortest card would clip the longest one. */
function PathCardTile({
  card,
  i,
  total,
  className,
}: {
  card: PathCard;
  i: number;
  total: number;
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

  // Flat (no-photo) cards keep the neutral gradient-wash background — no
  // accent-colored gradient wash (2026-08-19: cut per Tracy — flat neutral
  // card instead).
  const flatBg = `linear-gradient(160deg, rgba(255,255,255,.035), rgba(255,255,255,0)), ${GRAPHITE}`;
  const hasImage = Boolean(card.image);
  const cornerClasses = getCornerClasses(i, total);

  const cardStyle: CSSProperties = {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    border: `1px solid ${fx.hover ? ACCENT : rgba(ACCENT, 0.3)}`,
    background: hasImage ? GRAPHITE : flatBg,
    transform: `perspective(1000px) rotateX(${fx.rx}deg) rotateY(${fx.ry}deg) translateZ(${fx.hover ? 14 : 0}px) scale(${fx.hover ? 1.015 : 1})`,
    transition:
      "transform 0.2s cubic-bezier(.2,.8,.2,1), background 0.3s ease, border-color 0.3s ease",
  };

  const badgeRow = (
    <div className="mb-4 inline-flex w-fit items-center gap-3">
      <div
        className="flex h-11 w-11 flex-none items-center justify-center rounded-full font-display text-lg font-bold"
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
  );

  const links = (
    <div className="mt-4 flex flex-col gap-2.5">
      {card.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => playTone(720, 0.05, 0.035)}
          className="group/link flex w-full items-center justify-between gap-3 rounded-xl border border-[#22d3ee]/50 bg-[#22d3ee]/10 px-4 py-3 font-display text-[12.5px] font-semibold tracking-[0.06em] text-[#22d3ee] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22d3ee] hover:bg-[#22d3ee] hover:text-[#050505]"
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
  );

  // Photo cards render white/opacity text over the frosted panel; flat
  // cards keep the site's electric-white token, same as before.
  const body = hasImage ? (
    <>
      {badgeRow}
      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
        {card.title}
      </h3>
      <p className="mt-2.5 font-body text-[14.5px] leading-[1.65] text-white/85">
        {card.description}
      </p>
      {links}
      {card.disclosure && (
        <p className="mt-4 border-t border-white/10 pt-3 font-body text-[11.5px] leading-relaxed text-white/60">
          {card.disclosure}
        </p>
      )}
    </>
  ) : (
    <>
      {badgeRow}
      <h3 className="font-display text-xl font-bold text-electric-white sm:text-2xl">
        {card.title}
      </h3>
      <p className="mt-3 font-body text-[14.5px] leading-[1.65] text-electric-white/80">
        {card.description}
      </p>
      {links}
      {card.disclosure && (
        <p className="mt-4 border-t border-white/10 pt-3 font-body text-[11.5px] leading-relaxed text-electric-white/50">
          {card.disclosure}
        </p>
      )}
    </>
  );

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={handleEnter}
      className={`${cornerClasses} ${className ?? ""}`}
      style={cardStyle}
    >
      {/* accent top bar — flat solid fill, no gradient or glow shadow
          (2026-08-19: cut per Tracy) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          zIndex: 20,
          background: fx.hover ? ACCENT : "rgba(255,255,255,0.1)",
          transition: "background 0.3s ease",
        }}
      />

      {card.image ? (
        <>
          {/* Fixed-height photo crop — the bento "top block." */}
          <div className="relative h-[220px] w-full shrink-0 overflow-hidden">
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
                background: `linear-gradient(180deg, rgba(5,5,5,${fx.hover ? 0.15 : 0.25}) 0%, rgba(5,5,5,${fx.hover ? 0.55 : 0.65}) 70%, rgba(5,5,5,0.92) 100%)`,
                transition: "background 0.3s ease",
              }}
            />
          </div>
          {/* Frosted content panel, pulled up over the bottom of the photo
              with a negative margin — the defining "bento" layered look.
              Height is auto, not fixed, so it fits whatever content each
              step needs (Money Printers' 4 buttons vs. a single CTA). */}
          <div className="relative z-10 -mt-14 mx-4 mb-4 flex flex-1 flex-col rounded-2xl bg-black/60 px-5 py-5 backdrop-blur-xl sm:mx-5 sm:mb-5 sm:px-6 sm:py-6">
            {body}
          </div>
        </>
      ) : (
        <div className="relative z-10 flex flex-1 flex-col px-7 py-8 sm:px-9 sm:py-9">
          {body}
        </div>
      )}
    </div>
  );
}

export default function ChooseYourPath() {
  const total = PATHS.length;
  return (
    <div
      className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2"
      style={{ perspective: 800 }}
    >
      {PATHS.map((card, i) => (
        <PathCardTile
          key={card.title}
          card={card}
          i={i}
          total={total}
          className={i === total - 1 ? "sm:col-span-2" : undefined}
        />
      ))}
    </div>
  );
}
