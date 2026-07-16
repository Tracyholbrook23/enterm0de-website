import Link from "next/link";

export default function TradingPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center justify-center gap-6 bg-void-black px-6 text-center">
      <h1 className="font-display text-3xl font-bold tracking-[0.1em] text-electric-white sm:text-5xl">
        TRADING
      </h1>
      <p className="max-w-md font-body text-electric-white/60">
        The Market Realm is being built. Full content coming soon.
      </p>
      <Link
        href="/"
        className="font-body text-sm tracking-[0.2em] text-voltage-gold hover:text-electric-yellow"
      >
        ← BACK TO THE REALM
      </Link>
    </div>
  );
}
