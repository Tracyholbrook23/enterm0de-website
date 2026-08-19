"use client";

import { useState, type FormEvent } from "react";

type InquiryType = "city" | "flex" | "waitlist" | "challenge";

type InquiryCopy = {
  subject: string;
  button: string;
};

const COPY: Record<InquiryType, InquiryCopy> = {
  city: {
    subject: "MØDE Performance — Request My City",
    button: "SEND CITY REQUEST",
  },
  flex: {
    subject: "MØDE Performance — Flex Session Request",
    button: "SEND FLEX REQUEST",
  },
  waitlist: {
    subject: "MØDE Performance — Camps + Clinics Waitlist",
    button: "JOIN THE WAITLIST",
  },
  challenge: {
    subject: "MØDE Performance — 1v1 Challenge Application",
    button: "SUBMIT CHALLENGE APPLICATION",
  },
};

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mqerlnqd";

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

type Status = "idle" | "submitting" | "success" | "error";

export default function InquiryForm({ type }: { type: InquiryType }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      _subject: COPY[type].subject,
      "Inquiry type": COPY[type].subject,
      Name: value(formData, "name"),
      email: value(formData, "email"),
      Phone: value(formData, "phone") || "Not provided",
      "Athlete age / group": value(formData, "athlete") || "Not provided",
      "City / location": value(formData, "location"),
      "Preferred dates / times": value(formData, "timing") || "Flexible",
      "Goals and details": value(formData, "details"),
      ...(type === "challenge"
        ? {
            Height: value(formData, "height"),
            Weight: value(formData, "weight"),
            "Basketball experience": value(formData, "experience"),
            "Current playing level": value(formData, "level"),
            Instagram: value(formData, "instagram") || "Not provided",
            "Why they want the challenge": value(formData, "why"),
          }
        : {}),
    };

    setStatus("submitting");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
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

  if (status === "success") {
    return (
      <div className="mt-10 rounded-2xl border border-[#f5a623]/30 bg-[#f5a623]/5 px-6 py-8 text-left">
        <p className="font-display text-lg font-bold text-electric-white">
          {type === "challenge" ? "Application sent." : "Request sent."}
        </p>
        <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-electric-white/70">
          {type === "challenge"
            ? "Thanks — MØDE will review your application and follow up at the email you provided. Payment is only arranged after approval."
            : "Thanks — your request is in. MØDE will follow up at the email you provided."}
        </p>
      </div>
    );
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 font-body text-sm text-electric-white outline-none transition-colors placeholder:text-electric-white/30 focus:border-[#f5a623]";
  const labelClass =
    "font-display text-xs font-semibold tracking-[0.16em] text-electric-white/75";

  return (
    <form onSubmit={handleSubmit} className="mt-10 grid gap-5 text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          NAME <span className="text-[#f5a623]">*</span>
          <input className={inputClass} name="name" autoComplete="name" required />
        </label>
        <label className={labelClass}>
          EMAIL <span className="text-[#f5a623]">*</span>
          <input
            className={inputClass}
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </label>
        <label className={labelClass}>
          PHONE
          <input className={inputClass} name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className={labelClass}>
          {type === "challenge" ? "AGE" : "ATHLETE AGE / GROUP SIZE"}
          <input
            className={inputClass}
            name="athlete"
            placeholder="Example: age 14, or group of 8"
            required={type === "challenge"}
          />
        </label>
        {type === "challenge" && (
          <>
            <label className={labelClass}>
              HEIGHT <span className="text-[#f5a623]">*</span>
              <input className={inputClass} name="height" placeholder={'Example: 6\'2"'} required />
            </label>
            <label className={labelClass}>
              WEIGHT <span className="text-[#f5a623]">*</span>
              <input className={inputClass} name="weight" placeholder="Example: 185 lbs" required />
            </label>
            <label className={labelClass}>
              BASKETBALL EXPERIENCE <span className="text-[#f5a623]">*</span>
              <input className={inputClass} name="experience" placeholder="Example: high school varsity" required />
            </label>
            <label className={labelClass}>
              CURRENT PLAYING LEVEL <span className="text-[#f5a623]">*</span>
              <select className={inputClass} name="level" defaultValue="" required>
                <option value="" disabled>Select a division</option>
                <option>Recreational Adult</option>
                <option>College Player</option>
                <option>Competitive / Semi-Pro</option>
                <option>Pro</option>
              </select>
            </label>
            <label className={labelClass}>
              INSTAGRAM (OPTIONAL)
              <input className={inputClass} name="instagram" placeholder="@username" />
            </label>
          </>
        )}
        <label className={labelClass}>
          CITY / LOCATION <span className="text-[#f5a623]">*</span>
          <input
            className={inputClass}
            name="location"
            autoComplete="address-level2"
            required
          />
        </label>
        <label className={labelClass}>
          PREFERRED DATES / TIMES
          <input
            className={inputClass}
            name="timing"
            placeholder="Share a few options if possible"
          />
        </label>
      </div>

      <label className={labelClass}>
        {type === "challenge" ? "ANYTHING ELSE MØDE SHOULD KNOW?" : <>GOALS &amp; DETAILS <span className="text-[#f5a623]">*</span></>}
        <textarea
          className={`${inputClass} min-h-36 resize-y`}
          name="details"
          placeholder={type === "challenge" ? "Optional context, availability, or questions." : "Tell Mo what you want to work on and anything he should know."}
          required={type !== "challenge"}
        />
      </label>

      {type === "challenge" && (
        <label className={labelClass}>
          WHY DO YOU WANT THE CHALLENGE? <span className="text-[#f5a623]">*</span>
          <textarea className={`${inputClass} min-h-28 resize-y`} name="why" placeholder="Tell MØDE why you want this matchup." required />
        </label>
      )}

      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-full bg-[#f5a623] px-8 py-3.5 font-display text-[13px] font-bold tracking-[0.16em] text-void-black transition-colors hover:bg-electric-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "SENDING…" : COPY[type].button}
        </button>
        <p className="mt-3 max-w-xl font-body text-xs leading-relaxed text-electric-white/50">
          {type === "challenge"
            ? "Your application goes straight to MØDE. Payment is only collected after the matchup is approved."
            : "Your request goes straight to MØDE — no email app required."}
        </p>
        {status === "error" && (
          <p className="mt-2 max-w-xl font-body text-xs leading-relaxed text-red-400">
            Something went wrong sending this. Please try again, or email
            connect@enterm0de.com directly.
          </p>
        )}
        <p className="sr-only" aria-live="polite">
          {status === "submitting" ? "Sending your request." : ""}
        </p>
      </div>
    </form>
  );
}
