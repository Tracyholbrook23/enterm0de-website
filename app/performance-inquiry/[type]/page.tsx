import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InquiryForm from "./InquiryForm";

const INQUIRY_TYPES = {
  city: {
    eyebrow: "REQUEST MY CITY",
    title: "Bring MØDE to your city.",
    description:
      "Tell us where you are, who the experience is for, and what you want to build. Travel bookings receive a custom quote based on the format, location, and number of athletes.",
  },
  flex: {
    eyebrow: "MØDE FLEX SESSION",
    title: "Request a time outside the calendar.",
    description:
      "Use this for special morning workouts, evening adult runs, film breakdowns, Run With MØDE sessions, or another custom performance request.",
  },
  waitlist: {
    eyebrow: "CAMPS + CLINICS",
    title: "Join the activation waitlist.",
    description:
      "Camps and clinics are activating soon. Share your city, athlete information, and interest so MØDE can plan upcoming opportunities.",
  },
  challenge: {
    eyebrow: "MØDE 1V1 CHALLENGE",
    title: "Apply to challenge MØDE.",
    description:
      "Tell us about your game and why you want the matchup. MØDE reviews every application before approving a challenge and sending payment details.",
  },
} as const;

type InquiryType = keyof typeof INQUIRY_TYPES;

function isInquiryType(value: string): value is InquiryType {
  return value in INQUIRY_TYPES;
}

type PageProps = {
  params: Promise<{ type: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { type } = await params;
  if (!isInquiryType(type)) return {};

  return {
    title: `${INQUIRY_TYPES[type].eyebrow} — MØDE Performance`,
    description: INQUIRY_TYPES[type].description,
  };
}

export default async function PerformanceInquiryPage({ params }: PageProps) {
  const { type } = await params;
  if (!isInquiryType(type)) notFound();

  const copy = INQUIRY_TYPES[type];

  return (
    <main className="flex min-h-screen flex-1 items-center px-4 py-28 sm:px-8">
      <div className="mx-auto w-full max-w-3xl rounded-3xl border border-[#f5a623]/25 bg-void-black/90 px-5 py-8 shadow-2xl backdrop-blur-md sm:px-10 sm:py-12">
        <span className="font-display text-xs font-semibold tracking-[0.3em] text-[#f5a623]">
          {copy.eyebrow}
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-electric-white sm:text-6xl">
          {copy.title}
        </h1>
        <p className="mt-4 max-w-2xl font-body text-sm leading-[1.75] text-electric-white/70 sm:text-base">
          {copy.description}
        </p>

        <InquiryForm type={type} />

        <Link
          href="/basketball-training"
          className="mt-10 inline-block font-body text-xs tracking-[0.18em] text-voltage-gold hover:text-electric-yellow"
        >
          ← BACK TO MØDE PERFORMANCE
        </Link>
      </div>
    </main>
  );
}
