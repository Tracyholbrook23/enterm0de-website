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

/** Shared cursor-tilt + spotlight-glow state used by both the walkthrough
 * step card and the single entry card below (factored out of what used to
 * be `PathCardTile`-only logic, now that there are two card types). `seed`
 * just staggers the hover tone per card. */
function useTiltFx(seed: number) {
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
    playTone(560 + seed * 70, 0.06, 0.045);
  };

  return { fx, handleMove, handleLeave, handleEnter };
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
//
// 2026-08-28: All 7 of these used to render as a single dumped grid, which
// read as a wall of cards. Per Tracy, the section now shows one entry card
// (`PathIntroCard`) and this same list is walked one card at a time inside
// `PathWalkthroughModal` — content untouched, just the presentation.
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
// last) spans the full width as its own row.
// Top-left corner belongs to card 0 on every layout. Top-right belongs to
// card 0 on mobile (single stacked column, card 0 owns the whole top edge)
// but to card 1 on `sm:`+ (two columns, card 1 owns the top-right cell) —
// that's the one corner that needs a breakpoint-specific class. Bottom-left
// and bottom-right both belong to the last card on every layout, since it's
// either the bottom of the stack (mobile) or its own full-width bottom row
// (`sm:`+).
//
// 2026-08-28: this grid is no longer rendered directly on the page (see
// `PathIntroCard`/`PathWalkthroughModal` below), but `PathCardTile` still
// uses it when it's shown one-at-a-time in the modal isn't a grid member —
// kept for the day this list needs to go back to a grid somewhere.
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
 * tuned for the shortest card would clip the longest one.
 *
 * `standalone` is used when exactly one of these is shown on its own (the
 * walkthrough modal) instead of side-by-side in a bento grid — it skips the
 * grid corner math in `getCornerClasses`, which only makes sense once
 * several tiles share seams, and rounds all four corners evenly instead. */
function PathCardTile({
  card,
  i,
  total,
  standalone,
}: {
  card: PathCard;
  i: number;
  total: number;
  standalone?: boolean;
}) {
  const { fx, handleMove, handleLeave, handleEnter } = useTiltFx(i);

  // Flat (no-photo) cards keep the neutral gradient-wash background — no
  // accent-colored gradient wash (2026-08-19: cut per Tracy — flat neutral
  // card instead).
  const flatBg = `linear-gradient(160deg, rgba(255,255,255,.035), rgba(255,255,255,0)), ${GRAPHITE}`;
  const hasImage = Boolean(card.image);
  const cornerClasses = standalone
    ? "rounded-[28px] sm:rounded-[32px]"
    : getCornerClasses(i, total);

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
      className={cornerClasses}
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

/** The single entry point for "Choose Your Path" — replaces what used to be
 * all 7 step cards dumped on the page at once. Same tilt/glow treatment as
 * the step cards, but the whole card (and the CTA inside it) just opens the
 * step-through modal at step 1 rather than linking anywhere itself. */
function PathIntroCard({ onStart }: { onStart: () => void }) {
  const { fx, handleMove, handleLeave, handleEnter } = useTiltFx(0);

  const cardStyle: CSSProperties = {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    cursor: "pointer",
    border: `1px solid ${fx.hover ? ACCENT : rgba(ACCENT, 0.3)}`,
    background: GRAPHITE,
    transform: `perspective(1000px) rotateX(${fx.rx}deg) rotateY(${fx.ry}deg) translateZ(${fx.hover ? 14 : 0}px) scale(${fx.hover ? 1.015 : 1})`,
    transition:
      "transform 0.2s cubic-bezier(.2,.8,.2,1), background 0.3s ease, border-color 0.3s ease",
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onStart();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Start the Choose Your Path walkthrough"
      onClick={onStart}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={handleEnter}
      className="mx-auto w-full max-w-2xl rounded-[28px] sm:rounded-[40px]"
      style={cardStyle}
    >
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

      <div className="relative h-[240px] w-full shrink-0 overflow-hidden sm:h-[300px]">
        <Image
          src="/images/mo-trading-desk.jpg"
          alt=""
          fill
          sizes="(max-width: 640px) 90vw, 672px"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(180deg, rgba(5,5,5,${fx.hover ? 0.2 : 0.3}) 0%, rgba(5,5,5,${fx.hover ? 0.6 : 0.7}) 65%, rgba(5,5,5,0.94) 100%)`,
            transition: "background 0.3s ease",
          }}
        />
      </div>

      <div className="relative z-10 -mt-16 mx-4 mb-4 flex flex-1 flex-col rounded-2xl bg-black/60 px-6 py-6 backdrop-blur-xl sm:mx-6 sm:mb-6 sm:px-9 sm:py-8">
        <span
          className="mb-4 inline-flex w-fit items-center rounded-full px-3 py-1 font-display text-[11px] font-bold tracking-[0.1em]"
          style={{ background: ACCENT, color: "#050505" }}
        >
          {PATHS.length} STEPS · START TO FINISH
        </span>
        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Your Path to Trading with MØDE
        </h3>
        <p className="mt-2.5 max-w-[520px] font-body text-[14.5px] leading-[1.65] text-white/85">
          From joining the community to placing your first informed trade —
          one walkthrough, in order. Tap in and we&rsquo;ll guide you through
          each step.
        </p>
        <span
          className="mt-6 flex w-fit items-center gap-3 rounded-xl border px-5 py-3 font-display text-[12.5px] font-semibold tracking-[0.06em] backdrop-blur-sm transition-all duration-200"
          style={{
            borderColor: fx.hover ? ACCENT : rgba(ACCENT, 0.5),
            background: fx.hover ? ACCENT : rgba(ACCENT, 0.1),
            color: fx.hover ? "#050505" : ACCENT,
          }}
        >
          START THE WALKTHROUGH
          <span
            aria-hidden="true"
            className="flex-none transition-transform duration-200"
            style={{ transform: fx.hover ? "translateX(4px)" : undefined }}
          >
            →
          </span>
        </span>
      </div>
    </div>
  );
}

/** Step-through modal: shows exactly one `PATHS` card at a time with
 * back/next controls and a dot progress indicator, so the section reads as
 * a single clean entry point instead of 7 cards dumped on the page. */
function PathWalkthroughModal({
  step,
  onStepChange,
  onClose,
}: {
  step: number;
  onStepChange: (step: number) => void;
  onClose: () => void;
}) {
  const total = PATHS.length;
  const isFirst = step === 0;
  const isLast = step === total - 1;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && step < total - 1) onStepChange(step + 1);
      if (e.key === "ArrowLeft" && step > 0) onStepChange(step - 1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [step, total, onStepChange, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 px-4 py-8 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="font-display text-xs font-bold tracking-[0.25em]"
              style={{ color: ACCENT }}
            >
              {step + 1} / {total}
            </span>
            <div className="flex gap-1.5">
              {PATHS.map((_, dot) => (
                <button
                  key={dot}
                  type="button"
                  aria-label={`Go to step ${dot + 1}`}
                  onClick={() => onStepChange(dot)}
                  className="h-1.5 rounded-full transition-all duration-200"
                  style={{
                    width: dot === step ? 18 : 6,
                    background: dot === step ? ACCENT : "rgba(255,255,255,0.25)",
                  }}
                />
              ))}
            </div>
          </div>
          <button
            type="button"
            aria-label="Close walkthrough"
            onClick={onClose}
            className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-white/15 font-display text-lg leading-none text-white/70 transition-colors hover:border-[#22d3ee]/60 hover:text-white"
          >
            ×
          </button>
        </div>

        <PathCardTile card={PATHS[step]} i={step} total={total} standalone />

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onStepChange(step - 1)}
            disabled={isFirst}
            className={`rounded-xl border px-5 py-2.5 font-display text-[12.5px] font-semibold tracking-[0.06em] transition-colors ${
              isFirst
                ? "cursor-not-allowed border-white/10 text-white/25"
                : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
            }`}
          >
            ← BACK
          </button>
          <button
            type="button"
            onClick={() => (isLast ? onClose() : onStepChange(step + 1))}
            className="rounded-xl px-6 py-2.5 font-display text-[12.5px] font-semibold tracking-[0.06em] text-[#050505] transition-colors hover:bg-white"
            style={{ background: ACCENT }}
          >
            {isLast ? "DONE" : "NEXT →"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ChooseYourPath() {
  const [step, setStep] = useState<number | null>(null);

  return (
    <>
      <PathIntroCard onStart={() => setStep(0)} />
      {step !== null && (
        <PathWalkthroughModal
          step={step}
          onStepChange={setStep}
          onClose={() => setStep(null)}
        />
      )}
    </>
  );
}
