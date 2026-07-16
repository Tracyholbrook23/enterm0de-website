const WORD_ONE = [
  { ch: "E", delay: 0 },
  { ch: "N", delay: 0.04 },
  { ch: "T", delay: 0.08 },
  { ch: "E", delay: 0.12 },
  { ch: "R", delay: 0.16 },
];

const WORD_TWO = [
  { ch: "M", delay: 0.24 },
  { ch: "Ø", delay: 0.28, accent: true },
  { ch: "D", delay: 0.32 },
  { ch: "E", delay: 0.36 },
];

/** "ENTER MØDE" with a per-letter stagger-in (fade + rise + unblur), the
 * Ø rendered in electric-yellow. Pure CSS keyframe (see .letter-in in
 * globals.css) — no client JS needed. */
export default function HeroHeadline() {
  return (
    <h1
      className="font-display font-bold tracking-[0.06em] text-electric-white"
      style={{ fontSize: "clamp(40px, 7vw, 88px)", lineHeight: 1, margin: 0 }}
    >
      {WORD_ONE.map((l, i) => (
        <span
          key={`w1-${i}`}
          className="letter-in"
          style={{ animationDelay: `${l.delay}s` }}
        >
          {l.ch}
        </span>
      ))}
      <span
        className="letter-in inline-block"
        style={{ width: "0.35em", animationDelay: "0.2s" }}
      >
        {" "}
      </span>
      {WORD_TWO.map((l, i) => (
        <span
          key={`w2-${i}`}
          className={`letter-in ${l.accent ? "text-electric-yellow" : ""}`}
          style={{ animationDelay: `${l.delay}s` }}
        >
          {l.ch}
        </span>
      ))}
    </h1>
  );
}
