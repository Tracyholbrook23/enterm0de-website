"use client";

import { useId, useState, type FormEvent } from "react";

// Localized to this component only — the rest of /trading stays on the
// page's cyan accent (#22d3ee). Austin Link Up gets its own gold → orange
// identity so the event reads as a distinct, premium one-off.
const GOLD = "#d9a900";
const ORANGE = "#f5a623";
const CARD_BG_TOP = "#1a1208";
const CARD_BG_BOTTOM = "#0d0805";

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgba(hex: string, a: number) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

const EVENT_BADGES = ["FREE TO GET IN", "FREE TO FUND & START AN ACCOUNT", "IN PERSON"];

const EXPERIENCE_OPTIONS = [
  { value: "new", label: "NEW — NEVER TRADED" },
  { value: "some", label: "SOME EXPERIENCE" },
  { value: "active", label: "ACTIVE TRADER" },
];

type Status = "idle" | "submitting" | "success" | "error";

// text-base (16px) rather than the site's usual text-sm on inputs — keeps
// iOS Safari from auto-zooming the viewport when a field is focused.
const inputClass =
  "mt-2 w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3.5 font-body text-base text-electric-white outline-none transition-colors placeholder:text-electric-white/30 focus-visible:border-[#f5a623] focus-visible:ring-2 focus-visible:ring-[#f5a623]/40";
const labelClass = "block font-display text-xs font-semibold tracking-[0.18em] text-electric-white/75";

export default function AustinLinkUpRSVP() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const legendId = useId();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting" || status === "success") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      experience: String(formData.get("experience") ?? ""),
    };

    if (!payload.name || !payload.phone || !payload.experience) {
      setStatus("error");
      setErrorMessage("Please add your name, phone number, and trading experience.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    }
  }

  const submitting = status === "submitting";

  return (
    <div id="austin-link-up" className="w-full scroll-mt-24 text-left">
      {/* HEADER */}
      <span
        className="font-display text-xs font-semibold tracking-[0.35em]"
        style={{ color: GOLD }}
      >
        04 / AUSTIN LINK UP
      </span>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span
          className="rounded-full border px-4 py-1.5 font-display text-[11px] font-bold tracking-[0.2em]"
          style={{ borderColor: rgba(GOLD, 0.45), background: rgba(GOLD, 0.1), color: GOLD }}
        >
          AUSTIN, TX · 512
        </span>
      </div>

      <h2
        className="mt-4 font-display font-bold leading-[0.95]"
        style={{
          fontSize: "clamp(38px, 7vw, 76px)",
          background: `linear-gradient(90deg, ${GOLD}, ${ORANGE})`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        AUSTIN LINK UP
      </h2>
      <p className="mt-2 font-display text-sm font-semibold tracking-[0.28em] text-electric-white/80 sm:text-base">
        MONEY PRINTERS × PULL UP BOIZZ
      </p>
      <p className="mt-3 font-body text-xs font-semibold tracking-[0.25em] text-electric-white/45">
        HOSTED BY MØDE
      </p>

      {/* EVENT / RSVP CARD */}
      <div
        className="relative mt-10 overflow-hidden rounded-3xl border px-5 py-8 sm:px-9 sm:py-11"
        style={{
          borderColor: rgba(GOLD, 0.3),
          background: `linear-gradient(160deg, ${CARD_BG_TOP}, ${CARD_BG_BOTTOM})`,
          boxShadow: `0 0 70px -28px ${rgba(ORANGE, 0.45)}`,
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, ${ORANGE}, transparent)` }}
        />

        {/* DATE / TIME */}
        <div
          className="grid grid-cols-2 rounded-2xl border"
          style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)" }}
        >
          <div className="px-4 py-4 sm:px-7 sm:py-5">
            <span className="block font-display text-[10.5px] font-semibold tracking-[0.25em] text-electric-white/45 sm:text-[11px]">
              TODAY
            </span>
            <span className="mt-1.5 block font-display text-lg font-bold text-electric-white sm:text-2xl">
              MON, AUG 17
            </span>
          </div>
          <div
            className="border-l px-4 py-4 sm:px-7 sm:py-5"
            style={{ borderColor: "rgba(255,255,255,0.1)" }}
          >
            <span className="block font-display text-[10.5px] font-semibold tracking-[0.25em] text-electric-white/45 sm:text-[11px]">
              STARTS
            </span>
            <span className="mt-1.5 block font-display text-lg font-bold sm:text-2xl" style={{ color: ORANGE }}>
              5:00 PM CST
            </span>
          </div>
        </div>

        {/* SESSION */}
        <div className="mt-7">
          <p className="font-display text-xs font-semibold tracking-[0.22em] text-electric-white/55">
            LIVE TRADING SESSION WITH
          </p>
          <p className="mt-1.5 font-display text-2xl font-bold leading-tight text-electric-white sm:text-[32px]">
            DE&rsquo;EL WOODS{" "}
            <span className="block sm:inline" style={{ color: GOLD }}>
              — 7-FIGURE DAY TRADER
            </span>
          </p>
        </div>

        {/* BADGES */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {EVENT_BADGES.map((badge) => (
            <span
              key={badge}
              className="rounded-full border px-3.5 py-1.5 font-display text-[11px] font-semibold tracking-[0.1em]"
              style={{ borderColor: rgba(GOLD, 0.4), background: rgba(GOLD, 0.08), color: GOLD }}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* FORM / SUCCESS */}
        <div className="mt-9 border-t pt-9" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          {status === "success" ? (
            <div role="status" aria-live="polite" className="text-center sm:text-left">
              <div
                className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-2xl font-bold sm:mx-0"
                style={{ background: `linear-gradient(135deg, ${GOLD}, ${ORANGE})`, color: "#050505" }}
              >
                ✓
              </div>
              <h3
                className="mt-5 font-display text-2xl font-bold tracking-[0.02em] sm:text-3xl"
                style={{ color: ORANGE }}
              >
                YOU&rsquo;RE LOCKED IN
              </h3>
              <p className="mx-auto mt-3 max-w-md font-body text-[15px] leading-[1.7] text-electric-white/75 sm:mx-0">
                See you tonight at 5:00 PM CST for the live session with
                De&rsquo;el Woods. You&rsquo;ll get directions once you&rsquo;re
                on the list.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass} htmlFor="rsvp-name">
                  FULL NAME <span style={{ color: ORANGE }}>*</span>
                  <input
                    id="rsvp-name"
                    className={inputClass}
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="First and last name"
                    required
                    disabled={submitting}
                  />
                </label>

                <label className={labelClass} htmlFor="rsvp-phone">
                  PHONE NUMBER <span style={{ color: ORANGE }}>*</span>
                  <input
                    id="rsvp-phone"
                    className={inputClass}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(512) 555-0148"
                    required
                    disabled={submitting}
                  />
                </label>

                <label className={`${labelClass} sm:col-span-2`} htmlFor="rsvp-email">
                  EMAIL <span className="text-electric-white/35">(optional)</span>
                  <input
                    id="rsvp-email"
                    className={inputClass}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@email.com"
                    disabled={submitting}
                  />
                </label>
              </div>

              <fieldset className="m-0 border-0 p-0">
                <legend id={legendId} className={labelClass}>
                  HAVE YOU TRADED BEFORE? <span style={{ color: ORANGE }}>*</span>
                </legend>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-3" role="radiogroup" aria-labelledby={legendId}>
                  {EXPERIENCE_OPTIONS.map((opt) => (
                    <label
                      key={opt.value}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3.5 font-display text-[12.5px] font-semibold tracking-[0.06em] text-electric-white/80 transition-colors has-[:checked]:border-[#f5a623] has-[:checked]:bg-[#f5a623]/10 has-[:checked]:text-electric-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#f5a623]/50"
                    >
                      <input
                        type="radio"
                        name="experience"
                        value={opt.value}
                        required
                        disabled={submitting}
                        className="peer h-4 w-4 flex-none accent-[#f5a623]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {status === "error" && (
                <p role="alert" className="font-body text-sm font-medium text-red-400">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 w-full rounded-full px-8 py-4 text-center font-display text-[15px] font-bold tracking-[0.18em] text-void-black transition-all disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                style={{
                  background: submitting ? rgba(ORANGE, 0.6) : `linear-gradient(90deg, ${GOLD}, ${ORANGE})`,
                  boxShadow: submitting ? "none" : `0 14px 34px -14px ${rgba(ORANGE, 0.6)}`,
                }}
              >
                {submitting ? "LOCKING IN…" : "LOCK IN MY SPOT"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* RECURRING FOOTER */}
      <p className="mt-6 text-center font-body text-xs tracking-[0.15em] text-electric-white/45 sm:text-left">
        Every Monday &amp; Wednesday · Austin Hoop Session ·{" "}
        <span className="font-semibold" style={{ color: GOLD }}>
          Keep Austin Weird
        </span>
      </p>
    </div>
  );
}
