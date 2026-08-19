// Route + shared constants for the MØDE Events section (Weekly Runs,
// Challenge MØDE, Challenge MØDE Himself). Sourced from Mo's "M0DE
// Performance" Google Doc, shared 2026-08-16 — see PROJECT_CHECKLIST.md
// Section 8 for the full build notes and open questions for Mo.
//
// This is a different, newer initiative from the existing MØDE Performance
// training pages at /basketball-training (personal coaching/booking) — kept
// deliberately separate per Tracy's direction. Do not merge the two.

export const EVENTS_ACCENT = "#a855f7";

export const EVENTS_LINKS = {
  landing: "/performance",
  apply: "/performance/apply",
  tickets: "/performance/tickets",
  register: "/performance/register",
  policies: "/performance/policies",
  challenge: "/performance/challenge",
} as const;

// Same Formspree form already wired to MØDE's inbox for the
// /performance-inquiry pages — reused here so every "email handoff" form on
// the site lands in one place until a dedicated events inbox/CRM exists.
export const EVENTS_FORMSPREE_ENDPOINT = "https://formspree.io/f/mqerlnqd";

export const EXPERIENCE_LEVELS = [
  "New / just getting into it",
  "Recreational Adult",
  "College Player",
  "Competitive / Semi-Pro",
  "Pro",
] as const;

// Next Challenge MØDE date/venue — Mo's doc left this as [TBA]. Update once
// he confirms a date; see checklist.
export const NEXT_CHALLENGE_DATE = "Date & venue TBA — announced soon";
