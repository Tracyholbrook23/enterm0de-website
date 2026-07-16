import Reveal from "../motion/Reveal";

/** "CHOOSE YOUR DIMENSION" scroll-reveal statement between the hero and
 * the dimension grid. */
export default function StatementSection() {
  return (
    <section className="flex min-h-[55vh] w-full items-center justify-center px-6 py-16 text-center">
      <Reveal className="max-w-3xl">
        <p className="mb-4 font-display text-[13px] font-semibold tracking-[0.35em] text-voltage-gold">
          CHOOSE YOUR DIMENSION
        </p>
        <h2
          className="font-display font-bold leading-[1.15] text-electric-white"
          style={{ fontSize: "clamp(28px, 5vw, 54px)" }}
        >
          Four lanes. One realm.
          <br />
          Pick where you enter.
        </h2>
      </Reveal>
    </section>
  );
}
