"use client";

import { useEffect, useState } from "react";

/** Fixed 3px top progress bar showing scroll position as a % of page
 * height. rAF-throttled and recalculated on resize (content height can
 * change, e.g. images loading in). */
export default function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className="fixed left-0 top-0 z-[60] h-[3px]"
      style={{
        width: `${pct}%`,
        background: "linear-gradient(90deg, #d9a900, #f5d90a)",
        boxShadow: "0 0 12px rgba(245,217,10,0.7)",
      }}
      aria-hidden="true"
    />
  );
}
