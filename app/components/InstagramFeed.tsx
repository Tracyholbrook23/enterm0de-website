"use client";

import { useEffect, useRef, useState } from "react";

// Keep SnapWidget at the dimensions supplied for the new embed, then scale
// the complete widget as one unit. This preserves its own grid layout on
// every screen size instead of stretching the iframe contents.
const NATIVE_WIDTH = 765;
const NATIVE_HEIGHT = 510;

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
        className="w-full max-w-[765px] overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
        style={{ height: NATIVE_HEIGHT * scale }}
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
            src="https://snapwidget.com/embed/1127830"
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
