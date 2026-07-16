/** Shared decorative pieces reused across the 4 inner "realm" hero
 * sections: a vertical accent divider, a bottom-right corner tag, and a
 * giant faint ghost numeral watermark. Pure presentational, no client
 * interactivity needed. */

export function VerticalDivider({
  color,
  side = "left",
}: {
  color: string;
  side?: "left" | "right";
}) {
  return (
    <div
      className={`pointer-events-none absolute top-[130px] hidden sm:block ${
        side === "left" ? "left-[6vw]" : "right-[6vw]"
      }`}
      style={{
        width: 3,
        height: "calc(100% - 260px)",
        background: `linear-gradient(180deg, transparent, ${color}, transparent)`,
      }}
    />
  );
}

export function CornerTag({ text }: { text: string }) {
  return (
    <div className="absolute bottom-7 right-[6vw] hidden font-display text-[13px] font-bold tracking-[0.2em] text-electric-white/35 sm:block">
      {text}
    </div>
  );
}

export function GhostNumeral({ text, color }: { text: string; color: string }) {
  return (
    <span
      className="pointer-events-none absolute right-[2vw] top-1/2 hidden -translate-y-1/2 select-none font-display font-bold leading-none sm:block"
      style={{ fontSize: "clamp(160px, 28vw, 440px)", color }}
    >
      {text}
    </span>
  );
}
