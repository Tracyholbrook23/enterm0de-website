import Image from "next/image";
import Link from "next/link";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="relative z-10 flex flex-col items-center gap-4 px-6 py-8 text-center">
      <Image
        src="/images/mode-mark.png"
        alt="MØDE"
        width={200}
        height={176}
        className="h-8 w-auto opacity-80"
      />
      <SocialLinks />
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-body text-[11px] tracking-[0.15em] text-electric-white/40">
        <Link href="/privacy" className="hover:text-electric-white/70">
          PRIVACY POLICY
        </Link>
        <Link href="/terms" className="hover:text-electric-white/70">
          TERMS OF SERVICE
        </Link>
        <Link href="/cookies" className="hover:text-electric-white/70">
          COOKIE POLICY
        </Link>
        <Link href="/shipping-policy" className="hover:text-electric-white/70">
          SHIPPING POLICY
        </Link>
        <Link href="/refund-policy" className="hover:text-electric-white/70">
          RETURN &amp; REFUND POLICY
        </Link>
      </div>
      <p className="font-body text-xs tracking-[0.2em] text-electric-white/40">
        © 2026 ENTER MODE HOLDINGS LLC — ENTERM0DE.COM
      </p>
      <p className="font-body text-[11px] tracking-[0.15em] text-electric-white/30">
        Website built by Tracy Holbrook —{" "}
        <a
          href="https://www.instagram.com/Trayfolio"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-electric-white/60"
        >
          @Trayfolio
        </a>
      </p>
    </footer>
  );
}
