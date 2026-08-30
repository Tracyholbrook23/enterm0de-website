"use client";

import { useState, type FormEvent } from "react";

// Reuses the same Formspree form already wired to MØDE's inbox for every
// other "email handoff" form on the site (see app/performance/links.ts and
// app/performance-inquiry/[type]/InquiryForm.tsx) until a dedicated
// marketplace inbox/CRM exists.
const CUSTOM_ORDER_FORMSPREE_ENDPOINT = "https://formspree.io/f/mqerlnqd";

const ACCENT = "#e6483c";

const GARMENT_TYPES = [
  "Agbada",
  "Boubou",
  "Kaftan",
  "Wedding attire",
  "Kids wear",
  "Suit / tailored fit",
  "Other",
] as const;

type Status = "idle" | "submitting" | "success" | "error";

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

const inputClass =
  "mt-2 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 font-body text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#e6483c]";
const labelClass = "font-body text-xs font-semibold tracking-[0.12em] text-neutral-700";
const required = <span style={{ color: ACCENT }}>*</span>;

export default function CustomOrderForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      _subject: "Senegal Marketplace — Custom Order Request",
      "Form type": "Senegal Marketplace — Custom Order Request",
      "Full name": value(formData, "name"),
      email: value(formData, "email"),
      "Phone / WhatsApp": value(formData, "phone") || "Not provided",
      "Garment type": value(formData, "garment"),
      "Fabric / color preference": value(formData, "fabric") || "Not provided",
      Height: value(formData, "height") || "Not provided",
      "Usual size / measurements": value(formData, "size") || "Not provided",
      "Occasion or deadline": value(formData, "occasion") || "Not provided",
      "Vision / description": value(formData, "vision"),
    };

    setStatus("submitting");

    try {
      const res = await fetch(CUSTOM_ORDER_FORMSPREE_ENDPOINT, {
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

  if (status === "success") {
    return (
      <div
        className="rounded-2xl border px-6 py-8 text-left"
        style={{ borderColor: `${ACCENT}4d`, background: `${ACCENT}0d` }}
      >
        <p className="font-display text-lg font-bold text-neutral-900">Request received</p>
        <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-neutral-600">
          Thank you — we&rsquo;re getting in touch with MØDE and crafting your piece. Look out for an
          email with pricing, fabric options, and next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          FULL NAME {required}
          <input className={inputClass} name="name" placeholder="Awa Diallo" autoComplete="name" required />
        </label>
        <label className={labelClass}>
          EMAIL {required}
          <input
            className={inputClass}
            name="email"
            type="email"
            placeholder="you@email.com"
            autoComplete="email"
            required
          />
        </label>
        <label className={labelClass}>
          PHONE / WHATSAPP
          <input className={inputClass} name="phone" type="tel" placeholder="+1 (512) 000-0000" autoComplete="tel" />
        </label>
        <label className={labelClass}>
          GARMENT TYPE {required}
          <select className={inputClass} name="garment" defaultValue="" required>
            <option value="" disabled>
              Select one
            </option>
            {GARMENT_TYPES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
      </div>

      <p className="-mt-2 font-body text-xs leading-relaxed text-neutral-500">
        Have a photo instead? Send it to us on{" "}
        <a
          href="https://www.instagram.com/enter.m0de"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
          style={{ color: ACCENT }}
        >
          Instagram
        </a>{" "}
        or WhatsApp after submitting — we&rsquo;ll match it to your request.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          FABRIC / COLOR PREFERENCE
          <input className={inputClass} name="fabric" placeholder="e.g. gold jacquard, deep indigo, kente trim" />
        </label>
        <label className={labelClass}>
          HEIGHT
          <input className={inputClass} name="height" placeholder={'5′9"'} />
        </label>
        <label className={labelClass}>
          USUAL SIZE / MEASUREMENTS
          <input className={inputClass} name="size" placeholder="e.g. Large, or chest 42in / waist 34in" />
        </label>
        <label className={labelClass}>
          OCCASION OR DEADLINE
          <input className={inputClass} name="occasion" placeholder="e.g. wedding on Oct 4, no rush" />
        </label>
      </div>

      <label className={labelClass}>
        TELL US YOUR VISION {required}
        <textarea
          className={`${inputClass} min-h-32 resize-y`}
          name="vision"
          placeholder="Describe the design, details, or feeling you're going for…"
          required
        />
      </label>

      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-full px-8 py-3.5 font-display text-[13px] font-bold tracking-[0.16em] text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{ background: ACCENT }}
        >
          {status === "submitting" ? "SENDING…" : "SEND CUSTOM REQUEST"}
        </button>
        <p className="mt-3 max-w-xl font-body text-xs leading-relaxed text-neutral-500">
          We reply within 1–2 business days with pricing and timeline.
        </p>
        {status === "error" && (
          <p className="mt-2 max-w-xl font-body text-xs leading-relaxed text-red-600">
            Something went wrong sending this. Please try again, or email connect@enterm0de.com directly.
          </p>
        )}
        <p className="sr-only" aria-live="polite">
          {status === "submitting" ? "Sending your submission." : ""}
        </p>
      </div>
    </form>
  );
}
