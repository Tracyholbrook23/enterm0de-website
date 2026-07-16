const TEXT = "MORE OPPORTUNITIES DETERMINE EVERYTHING • ";

/** Full-bleed outlined marquee band, pure CSS infinite scroll (20s
 * linear), no JS. Two copies of the text side by side so the -50%
 * translateX loop is seamless. */
export default function Marquee() {
  return (
    <section className="w-full overflow-hidden border-y border-white/5 py-10">
      <div
        className="flex whitespace-nowrap"
        style={{ animation: "marquee-scroll 20s linear infinite" }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            className="pr-16 font-display font-bold tracking-[0.05em]"
            style={{
              fontSize: "clamp(26px, 5vw, 58px)",
              color: "rgba(245,245,245,0.06)",
              WebkitTextStroke: "1px rgba(245,217,10,0.45)",
            }}
          >
            {TEXT.repeat(2)}
          </span>
        ))}
      </div>
    </section>
  );
}
