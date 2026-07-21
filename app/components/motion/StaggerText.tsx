/** Generic per-letter stagger-in for big hero titles (design handoff:
 * 1House/Trading/Performance redesign). Reuses the existing `.letter-in`
 * CSS keyframe (globals.css — fade + rise + unblur) already used by the
 * homepage's HeroHeadline, instead of duplicating it. Pass one string per
 * visual line (e.g. ["MØDE", "TRADING"]) and each line renders on its own
 * row, with delays continuing to increment across line breaks (plus a
 * small extra gap) so the whole title reads as one continuous stagger.
 * Pure CSS animation, and delays are computed functionally (no mutation)
 * — no client JS needed, safe to use in server components.
 *
 * `intensity` dials the per-letter motion up via the `.letter-in` keyframe's
 * CSS custom properties (--letter-y/scale/rot/blur/duration) — "default"
 * leaves those unset so existing usages (Home, 1House, Performance) render
 * pixel-identical to before; "bold" is a bigger, punchier drop-in rise with
 * a slight rotation wobble, for a hero that wants more presence. */
export default function StaggerText({
  lines,
  letterDelay = 0.04,
  startDelay = 0.02,
  lineGap = 0.06,
  intensity = "default",
}: {
  lines: string[];
  letterDelay?: number;
  startDelay?: number;
  lineGap?: number;
  intensity?: "default" | "bold";
}) {
  const letterVars =
    intensity === "bold"
      ? ({
          "--letter-y": "64px",
          "--letter-scale": "0.72",
          "--letter-rot": "-6deg",
          "--letter-blur": "14px",
          "--letter-duration": "0.85s",
        } as React.CSSProperties)
      : undefined;
  // Cumulative letter count of all lines before line `li`.
  const lettersBeforeLine = lines.reduce<number[]>((acc, line, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + lines[i - 1].length);
    return acc;
  }, []);

  return (
    <>
      {lines.map((line, li) => (
        <span key={li} style={{ display: "block" }}>
          {line.split("").map((ch, ci) => {
            const delay =
              startDelay +
              lineGap * li +
              letterDelay * (lettersBeforeLine[li] + ci);
            return (
              <span
                key={`${li}-${ci}`}
                className="letter-in"
                style={{ animationDelay: `${delay.toFixed(2)}s`, ...letterVars }}
              >
                {ch === " " ? " " : ch}
              </span>
            );
          })}
        </span>
      ))}
    </>
  );
}
