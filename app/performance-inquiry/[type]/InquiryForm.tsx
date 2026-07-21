"use client";

import { useState, type FormEvent } from "react";

type InquiryType = "city" | "flex" | "waitlist";

type InquiryCopy = {
  subject: string;
  button: string;
};

const COPY: Record<InquiryType, InquiryCopy> = {
  city: {
    subject: "MØDE Performance — Request My City",
    button: "PREPARE CITY REQUEST",
  },
  flex: {
    subject: "MØDE Performance — Flex Session Request",
    button: "PREPARE FLEX REQUEST",
  },
  waitlist: {
    subject: "MØDE Performance — Camps + Clinics Waitlist",
    button: "JOIN THE WAITLIST",
  },
};

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export default function InquiryForm({ type }: { type: InquiryType }) {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const lines = [
      `Inquiry: ${COPY[type].subject}`,
      "",
      `Name: ${value(formData, "name")}`,
      `Email: ${value(formData, "email")}`,
      `Phone: ${value(formData, "phone") || "Not provided"}`,
      `Athlete age / group: ${value(formData, "athlete") || "Not provided"}`,
      `City / location: ${value(formData, "location")}`,
      `Preferred dates / times: ${value(formData, "timing") || "Flexible"}`,
      "",
      "Goals and details:",
      value(formData, "details"),
    ];
    const mailto = `mailto:connect@enterm0de.com?subject=${encodeURIComponent(COPY[type].subject)}&body=${encodeURIComponent(lines.join("\n"))}`;

    setPrepared(true);
    window.location.href = mailto;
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
          ATHLETE AGE / GROUP SIZE
          <input
            className={inputClass}
            name="athlete"
            placeholder="Example: age 14, or group of 8"
          />
        </label>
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
        GOALS &amp; DETAILS <span className="text-[#f5a623]">*</span>
        <textarea
          className={`${inputClass} min-h-36 resize-y`}
          name="details"
          placeholder="Tell Mo what you want to work on and anything he should know."
          required
        />
      </label>

      <div>
        <button
          type="submit"
          className="rounded-full bg-[#f5a623] px-8 py-3.5 font-display text-[13px] font-bold tracking-[0.16em] text-void-black transition-colors hover:bg-electric-white"
        >
          {COPY[type].button}
        </button>
        <p className="mt-3 max-w-xl font-body text-xs leading-relaxed text-electric-white/50">
          This opens your email app with the request filled in. Review it and
          press Send. If it does not open, email connect@enterm0de.com directly.
        </p>
        <p className="sr-only" aria-live="polite">
          {prepared ? "Your email request is ready to review and send." : ""}
        </p>
      </div>
    </form>
  );
}
