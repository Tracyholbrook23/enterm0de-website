import Link from "next/link";
import Script from "next/script";

const CHANNELS = [
  {
    label: "GENERAL",
    detail: "connect@enterm0de.com",
    href: "mailto:connect@enterm0de.com",
  },
  {
    label: "FOUNDER",
    detail: "mo@enterm0de.com",
    href: "mailto:mo@enterm0de.com",
  },
  {
    label: "SUPPORT",
    detail: "support@enterm0de.com",
    href: "mailto:support@enterm0de.com",
  },
  {
    label: "PHONE",
    detail: "414-865-1527",
    href: "tel:+14148651527",
  },
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center justify-center gap-8 bg-void-black px-4 py-24 text-center sm:px-12">
      <h1 className="font-display text-3xl font-bold tracking-[0.1em] text-electric-white sm:text-5xl">
        CONTACT M<span className="text-electric-yellow">Ø</span>DE
      </h1>
      <p className="max-w-md font-body text-sm text-electric-white/70 sm:text-base">
        Reach out — general inquiries, direct to Mo, or support.
      </p>

      <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
        {CHANNELS.map((c) => (
          <a
            key={c.label}
            href={c.href}
            className="group flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:border-voltage-gold/50 hover:bg-white/[0.06]"
          >
            <span className="font-body text-[11px] font-medium tracking-[0.25em] text-voltage-gold">
              {c.label}
            </span>
            <span className="font-display text-lg font-semibold tracking-[0.03em] text-electric-white">
              {c.detail}
            </span>
          </a>
        ))}
      </div>

      <div className="w-full max-w-xl">
        <h2 className="mb-5 font-display text-lg font-bold tracking-[0.15em] text-electric-white sm:text-xl">
          BOOK A CALL
        </h2>
        <div
          className="calendly-inline-widget overflow-hidden rounded-2xl border border-white/10"
          data-url="https://calendly.com/moniang192?hide_gdpr_banner=1&background_color=050505&text_color=f5f5f5&primary_color=d9a900"
          style={{ minWidth: "280px", height: "430px" }}
        />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
      </div>

      <Link
        href="/"
        className="font-body text-sm tracking-[0.2em] text-voltage-gold hover:text-electric-yellow"
      >
        ← BACK TO THE REALM
      </Link>
    </div>
  );
}
