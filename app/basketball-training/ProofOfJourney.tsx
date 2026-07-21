"use client";

import { playTone } from "../lib/audio";

const ACCENT = "#f5a623";

type Clip = {
  label: string;
  href: string;
  platform: "Instagram" | "YouTube";
};

// Links Mo sent directly (highlights email + embedded in the "M0DE
// Performance" doc, both 2026-07-20). No original/downloadable files for
// these yet — see PROJECT_CHECKLIST.md Section 5e for the video-sourcing
// plan. Linking straight to the posts for now keeps quality intact instead
// of re-hosting a screen recording of them.
const CLIPS: Clip[] = [
  {
    label: "Basketball journey reel",
    href: "https://www.instagram.com/reel/DNBWIJGpNoQ/",
    platform: "Instagram",
  },
  {
    label: "College highlights",
    href: "https://www.instagram.com/reel/C_S_20YRzan/",
    platform: "Instagram",
  },
  {
    label: "Training reel",
    href: "https://www.instagram.com/reel/CfSVgZUrMFA/",
    platform: "Instagram",
  },
  {
    label: "Basketball post",
    href: "https://www.instagram.com/p/CS3Jb2FvKd-/",
    platform: "Instagram",
  },
  {
    label: "College basketball footage",
    href: "https://youtu.be/99mdc5hYG0U",
    platform: "YouTube",
  },
  {
    label: "Basketball highlights",
    href: "https://youtu.be/hkSuSY3yYOM",
    platform: "YouTube",
  },
];

function PlatformIcon({ platform }: { platform: Clip["platform"] }) {
  if (platform === "YouTube") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.4 3.5 12 3.5 12 3.5s-7.4 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c2 .6 9.4.6 9.4.6s7.4 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.5V8.5l6.4 3.5-6.4 3.5Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.3.06 2.16.26 2.93.56.8.3 1.47.72 2.14 1.38.66.67 1.08 1.34 1.38 2.14.3.77.5 1.63.56 2.93.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.3-.26 2.16-.56 2.93-.3.8-.72 1.47-1.38 2.14a5.7 5.7 0 0 1-2.14 1.38c-.77.3-1.63.5-2.93.56-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.3-.06-2.16-.26-2.93-.56a5.7 5.7 0 0 1-2.14-1.38A5.7 5.7 0 0 1 .65 21.8c-.3-.77-.5-1.63-.56-2.93C.03 17.57 0 17.17 0 14s0-3.6.07-4.9c.06-1.3.26-2.16.56-2.93.3-.8.72-1.47 1.38-2.14A5.7 5.7 0 0 1 4.15.65c.77-.3 1.63-.5 2.93-.56C8.4.03 8.8 0 12 0Zm0 5.35A6.45 6.45 0 1 0 12 18.3a6.45 6.45 0 0 0 0-12.9Zm0 10.65a4.2 4.2 0 1 1 0-8.4 4.2 4.2 0 0 1 0 8.4Zm6.7-10.9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
    </svg>
  );
}

export default function ProofOfJourney() {
  return (
    <div className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {CLIPS.map((clip) => (
        <a
          key={clip.href}
          href={clip.href}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => playTone(680, 0.05, 0.035)}
          className="group flex items-center justify-between gap-3 rounded-xl border px-5 py-4 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5"
          style={{
            borderColor: "rgba(245,166,35,0.3)",
            background: "rgba(245,166,35,0.06)",
          }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: ACCENT }}>
              <PlatformIcon platform={clip.platform} />
            </span>
            <div className="text-left">
              <div className="font-display text-[13px] font-semibold text-electric-white">
                {clip.label}
              </div>
              <div className="font-body text-[11px] tracking-wide text-electric-white/45">
                Watch on {clip.platform}
              </div>
            </div>
          </div>
          <span
            aria-hidden="true"
            className="flex-none font-display text-sm transition-transform duration-200 group-hover:translate-x-1"
            style={{ color: ACCENT }}
          >
            →
          </span>
        </a>
      ))}
    </div>
  );
}
