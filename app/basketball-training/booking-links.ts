const GENERAL_BOOKING_URL =
  "https://calendly.com/connect-enterm0de/m0de-performance-booking";

/**
 * Replace individual fallback values with Mo's paid Calendly event URLs as
 * each event type is created. Keeping this map in one place prevents pricing
 * cards and CTA buttons from drifting out of sync.
 */
export const PERFORMANCE_BOOKING_LINKS = {
  general: GENERAL_BOOKING_URL,
  youth: GENERAL_BOOKING_URL,
  private: GENERAL_BOOKING_URL,
  smallGroup: GENERAL_BOOKING_URL,
  hoop: GENERAL_BOOKING_URL,
  training: GENERAL_BOOKING_URL,
  wellness: GENERAL_BOOKING_URL,
} as const;

export const PERFORMANCE_INQUIRY_LINKS = {
  city: "/performance-inquiry/city",
  flex: "/performance-inquiry/flex",
  waitlist: "/performance-inquiry/waitlist",
} as const;
