"use client";

import DimensionCard, { type Dimension } from "../DimensionCard";
import { useInViewOnce } from "../motion/useInViewOnce";

/** Wraps the 4 dimension cards in a single reveal observer (they all
 * animate in together, staggered via each card's own transition delay)
 * instead of each card observing separately. */
export default function DimensionGrid({
  dimensions,
}: {
  dimensions: Dimension[];
}) {
  const [ref, revealed] = useInViewOnce<HTMLDivElement>();

  return (
    <section className="w-full px-4 py-10 sm:px-12">
      <div
        ref={ref}
        className="mx-auto grid w-full gap-[clamp(12px,3vw,22px)]"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
          maxWidth: 1240,
        }}
      >
        {dimensions.map((d, i) => (
          <DimensionCard key={d.name} d={d} i={i} revealed={revealed} />
        ))}
      </div>
    </section>
  );
}
