"use client";

import { useEffect, useRef, useState } from "react";

// Native size SnapWidget generated this embed at — keep the iframe at
// exactly this size so its internal layout (photo grid + attribution bar)
// renders the way SnapWidget intended, then scale the whole box visually
// to fit whatever width it's given. Stretching the iframe's own
// width/height directly distorts that internal layout.
const NATIVE_WIDTH = 480;
const NATIVE_HEIGHT = 160;
// SnapWidget's free-tier embed reserves a band below the photo row for its
// "Powered by SnapWidget" attribution link, which just isn't very visible
// against this site's dark theme — it reads as an empty gap. The iframe
// itself is left at full native size (so its internal proportions aren't
// distorted), but the outer container is clipped shorter than that, so the
// gap is cropped out of view instead of being scaled/stretched away.
const VISIBLE_HEIGHT = 122;

export default function InstagramFeed() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width) setScale(width / NATIVE_WIDTH);
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex w-full max-w-[1240px] flex-col items-center gap-4">
      <p className="font-body text-[12px] tracking-[0.3em] text-electric-white/70">
        FOLLOW THE JOURNEY — SEE MØDE BEING BUILT IN REAL LIFE{" "}
        <a
          href="https://www.instagram.com/m0.niang"
          target="_blank"
          rel="noopener noreferrer"
          className="text-voltage-gold hover:text-electric-yellow"
        >
          @m0.niang
        </a>
      </p>
      <div
        ref={containerRef}
        className="w-full max-w-[640px] overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
        style={{ height: VISIBLE_HEIGHT * scale }}
      >
        <div
          style={{
            width: NATIVE_WIDTH,
            height: NATIVE_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <iframe
            src="https://snapwidget.com/embed/1127198"
            title="Posts from Instagram"
            frameBorder="0"
            scrolling="no"
            style={{
              border: "none",
              overflow: "hidden",
              width: NATIVE_WIDTH,
              height: NATIVE_HEIGHT,
            }}
          />
        </div>
      </div>
    </div>
  );
}
