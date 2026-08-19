const GENERAL_BOOKING_URL = "https://calendly.com/connect-enterm0de";

/**
 * Replace individual fallback values with Mo's paid Calendly event URLs as
 * each event type is created. Keeping this map in one place prevents pricing
 * cards and CTA buttons from drifting out of sync.
 */
export const PERFORMANCE_BOOKING_LINKS = {
  general: GENERAL_BOOKING_URL,
  youth: "https://calendly.com/connect-enterm0de/youth-group-training-1",
  private: "https://calendly.com/connect-enterm0de/private-1-on-1-1",
  smallGroup: "https://calendly.com/connect-enterm0de/small-group-1",
  hoop: "https://calendly.com/connect-enterm0de/hoop-with-mode-2",
  training: GENERAL_BOOKING_URL,
  wellness: "https://calendly.com/connect-enterm0de/recover-with-mode-1",
  oneOnOne: "https://calendly.com/connect-enterm0de/1v1-challenge",
  sharpshooter: "https://calendly.com/connect-enterm0de/sharpshooter-mode",
  athleticism: "https://calendly.com/connect-enterm0de/mode-athleticism",
} as const;

export const PERFORMANCE_INQUIRY_LINKS = {
  city: "/performance-inquiry/city",
  flex: "/performance-inquiry/flex",
  waitlist: "/performance-inquiry/waitlist",
} as const;
