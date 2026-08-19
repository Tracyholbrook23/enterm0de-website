"use client";

import { useState, type FormEvent } from "react";
import { EVENTS_FORMSPREE_ENDPOINT, EXPERIENCE_LEVELS } from "./links";

export type EventFormKind = "apply" | "register" | "tickets" | "challenge";

type Status = "idle" | "submitting" | "success" | "error";

const COPY: Record<
  EventFormKind,
  { subject: string; button: string; successTitle: string; successBody: string }
> = {
  apply: {
    subject: "MØDE Events — Weekly Run Application",
    button: "SUBMIT APPLICATION",
    successTitle: "Application sent.",
    successBody:
      "MØDE reviews every application. If you're approved, you'll get confirmation by email or text — and you're in for every week after that.",
  },
  register: {
    subject: "MØDE Events — Challenge MØDE Registration",
    button: "SUBMIT REGISTRATION",
    successTitle: "Registration request sent.",
    successBody:
      "MØDE will confirm your bracket spot and send payment details for your $25 entry once the next Challenge MØDE date is locked in.",
  },
  tickets: {
    subject: "MØDE Events — Ticket Request",
    button: "REQUEST TICKETS",
    successTitle: "Ticket request sent.",
    successBody:
      "The next Challenge MØDE date hasn't been announced yet — MØDE will follow up with payment and details as soon as it is.",
  },
  challenge: {
    subject: "MØDE Events — Challenge MØDE Himself Submission",
    button: "SUBMIT YOUR CHALLENGE",
    successTitle: "Challenge submitted.",
    successBody:
      "MØDE will see it. If your challenge is accepted, you'll be contacted directly about the matchup.",
  },
};

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

const inputClass =
  "mt-2 w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 font-body text-sm text-electric-white outline-none transition-colors placeholder:text-electric-white/30 focus:border-[#a855f7]";
const labelClass =
  "font-display text-xs font-semibold tracking-[0.16em] text-electric-white/75";
const required = <span className="text-[#a855f7]">*</span>;

export default function EventForm({ kind }: { kind: EventFormKind }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const copy = COPY[kind];

    const base = {
      _subject: copy.subject,
      "Form type": copy.subject,
      Name: value(formData, "name"),
      email: value(formData, "email"),
      Phone: value(formData, "phone") || "Not provided",
    };

    let payload: Record<string, string> = base;

    if (kind === "apply") {
      payload = {
        ...base,
        "Experience level": value(formData, "experience"),
        "Where you've played": value(formData, "played"),
        "Why you want in": value(formData, "why"),
      };
    } else if (kind === "register") {
      payload = {
        ...base,
        Format: value(formData, "format"),
        "Teammate name(s)": value(formData, "teammates") || "N/A (1v1 or solo entry)",
        "Experience level": value(formData, "experience"),
        Instagram: value(formData, "instagram") || "Not provided",
        "Footage / proof of game": value(formData, "footage") || "Not provided",
      };
    } else if (kind === "tickets") {
      payload = {
        ...base,
        "Ticket tier": value(formData, "tier"),
        "Number of tickets": value(formData, "quantity"),
        Notes: value(formData, "notes") || "None",
      };
    } else if (kind === "challenge") {
      payload = {
        ...base,
        "Phone / IG handle": value(formData, "phone"),
        "Why MØDE should take this seriously": value(formData, "why"),
        "Experience level": value(formData, "experience"),
        "Footage / proof of game": value(formData, "footage") || "Not provided",
        Availability: value(formData, "availability"),
      };
    }

    setStatus("submitting");

    try {
      const res = await fetch(EVENTS_FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const copy = COPY[kind];

  if (status === "success") {
    return (
      <div className="mt-10 rounded-2xl border border-[#a855f7]/30 bg-[#a855f7]/5 px-6 py-8 text-left">
        <p className="font-display text-lg font-bold text-electric-white">{copy.successTitle}</p>
        <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-electric-white/70">
          {copy.successBody}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 grid gap-5 text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          {kind === "challenge" ? <>FULL NAME {required}</> : <>NAME {required}</>}
          <input className={inputClass} name="name" autoComplete="name" required />
        </label>
        <label className={labelClass}>
          EMAIL {required}
          <input className={inputClass} name="email" type="email" autoComplete="email" required />
        </label>
        <label className={labelClass}>
          {kind === "challenge" ? <>PHONE / IG HANDLE {required}</> : "PHONE"}
          <input
            className={inputClass}
            name="phone"
            type={kind === "challenge" ? "text" : "tel"}
            autoComplete="tel"
            placeholder={kind === "challenge" ? "Phone number or @handle" : undefined}
            required={kind === "challenge"}
          />
        </label>

        {(kind === "apply" || kind === "register" || kind === "challenge") && (
          <label className={labelClass}>
            EXPERIENCE LEVEL {required}
            <select className={inputClass} name="experience" defaultValue="" required>
              <option value="" disabled>
                Select a level
              </option>
              {EXPERIENCE_LEVELS.map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
          </label>
        )}

        {kind === "apply" && (
          <label className={labelClass}>
            WHERE YOU&apos;VE PLAYED {required}
            <input
              className={inputClass}
              name="played"
              placeholder="Leagues, gyms, teams, or runs you've played in"
              required
            />
          </label>
        )}

        {kind === "register" && (
          <>
            <label className={labelClass}>
              FORMAT {required}
              <select className={inputClass} name="format" defaultValue="" required>
                <option value="" disabled>
                  Select a format
                </option>
                <option>1v1</option>
                <option>2v2</option>
                <option>3v3</option>
              </select>
            </label>
            <label className={labelClass}>
              TEAMMATE NAME(S)
              <input
                className={inputClass}
                name="teammates"
                placeholder="Leave blank for 1v1 or a solo entry"
              />
            </label>
            <label className={labelClass}>
              INSTAGRAM (OPTIONAL)
              <input className={inputClass} name="instagram" placeholder="@username" />
            </label>
            <label className={labelClass}>
              FOOTAGE / PROOF OF GAME (OPTIONAL)
              <input className={inputClass} name="footage" placeholder="Link to a clip or highlight" />
            </label>
          </>
        )}

        {kind === "tickets" && (
          <>
            <label className={labelClass}>
              TICKET TIER {required}
              <select className={inputClass} name="tier" defaultValue="" required>
                <option value="" disabled>
                  Select a tier
                </option>
                <option>Spectator — $15</option>
                <option>Competitor Entry — $25 (register to compete instead)</option>
                <option>VIP / Courtside — $35</option>
              </select>
            </label>
            <label className={labelClass}>
              NUMBER OF TICKETS {required}
              <input className={inputClass} name="quantity" type="number" min={1} defaultValue={1} required />
            </label>
          </>
        )}

        {kind === "challenge" && (
          <label className={labelClass}>
            FOOTAGE / PROOF OF GAME (OPTIONAL)
            <input
              className={inputClass}
              name="footage"
              placeholder="Link to a clip or highlight — strengthens your submission"
            />
          </label>
        )}
      </div>

      {kind === "apply" && (
        <label className={labelClass}>
          WHY YOU WANT IN {required}
          <textarea
            className={`${inputClass} min-h-32 resize-y`}
            name="why"
            placeholder="Tell MØDE about your experience, run history, and what level you play at."
            required
          />
        </label>
      )}

      {kind === "challenge" && (
        <>
          <label className={labelClass}>
            WHY SHOULD MØDE TAKE THIS CHALLENGE SERIOUSLY? {required}
            <textarea
              className={`${inputClass} min-h-28 resize-y`}
              name="why"
              placeholder="Call your shot — keep it short."
              required
            />
          </label>
          <label className={labelClass}>
            ARE YOU AVAILABLE ONCE A DATE IS ANNOUNCED? {required}
            <select className={inputClass} name="availability" defaultValue="" required>
              <option value="" disabled>
                Select an answer
              </option>
              <option>Yes</option>
              <option>No</option>
              <option>Flexible</option>
            </select>
          </label>
        </>
      )}

      {kind === "tickets" && (
        <label className={labelClass}>
          ANYTHING ELSE?
          <textarea className={`${inputClass} min-h-24 resize-y`} name="notes" placeholder="Optional" />
        </label>
      )}

      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-full bg-[#a855f7] px-8 py-3.5 font-display text-[13px] font-bold tracking-[0.16em] text-void-black transition-colors hover:bg-electric-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "SENDING…" : copy.button}
        </button>
        <p className="mt-3 max-w-xl font-body text-xs leading-relaxed text-electric-white/50">
          Your submission goes straight to MØDE — no email app required. By
          submitting, you acknowledge the{" "}
          <a href="/performance/policies" className="text-[#a855f7] hover:text-electric-white">
            MØDE Event Policies
          </a>
          .
        </p>
        {status === "error" && (
          <p className="mt-2 max-w-xl font-body text-xs leading-relaxed text-red-400">
            Something went wrong sending this. Please try again, or email
            connect@enterm0de.com directly.
          </p>
        )}
        <p className="sr-only" aria-live="polite">
          {status === "submitting" ? "Sending your submission." : ""}
        </p>
      </div>
    </form>
  );
}
