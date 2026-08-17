import { isMailerConfigured, sendMail } from "../../lib/mailer";

const EXPERIENCE_VALUES = new Set(["new", "some", "active"]);
const EXPERIENCE_LABELS: Record<string, string> = {
  new: "New — never traded",
  some: "Some experience",
  active: "Active trader",
};
const NOTIFY_EMAIL = process.env.RSVP_NOTIFY_EMAIL || "connect@enterm0de.com";

type RsvpPayload = {
  name: string;
  phone: string;
  email: string;
  experience: string;
};

function isRsvpPayload(value: unknown): value is RsvpPayload {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.name === "string" &&
    typeof v.phone === "string" &&
    typeof v.email === "string" &&
    typeof v.experience === "string"
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid RSVP request." }, { status: 400 });
  }

  if (!isRsvpPayload(body)) {
    return Response.json({ error: "Invalid RSVP request." }, { status: 400 });
  }

  const name = body.name.trim().slice(0, 120);
  const phone = body.phone.trim().slice(0, 40);
  const email = body.email.trim().slice(0, 200);
  const experience = body.experience.trim();

  if (!name) {
    return Response.json({ error: "Enter your full name." }, { status: 400 });
  }
  if (!phone) {
    return Response.json({ error: "Enter a phone number." }, { status: 400 });
  }
  if (!EXPERIENCE_VALUES.has(experience)) {
    return Response.json(
      { error: "Let us know if you've traded before." },
      { status: 400 },
    );
  }

  console.log("[austin-link-up-rsvp]", {
    name,
    phone,
    email: email || null,
    experience,
    receivedAt: new Date().toISOString(),
  });

  if (!isMailerConfigured()) {
    // SMTP credentials for connect@enterm0de.com (Namecheap Private Email)
    // haven't been added as env vars yet — see app/lib/mailer.ts. Until
    // then the RSVP is still captured above in the server logs rather than
    // silently lost, but Mo won't get an email for it.
    console.warn(
      "[austin-link-up-rsvp] SMTP not configured (SMTP_USER/SMTP_PASS) — RSVP was not emailed.",
    );
    return Response.json({ ok: true });
  }

  try {
    await sendMail({
      to: NOTIFY_EMAIL,
      replyTo: email || undefined,
      subject: `Austin Link Up RSVP — ${name}`,
      text: [
        "New RSVP for Austin Link Up (Money Printers x Pull Up Boizz).",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "Not provided"}`,
        `Trading experience: ${EXPERIENCE_LABELS[experience] ?? experience}`,
        "",
        `Received: ${new Date().toLocaleString("en-US", { timeZone: "America/Chicago" })} CST`,
      ].join("\n"),
    });
  } catch (err) {
    console.error("[austin-link-up-rsvp] Failed to send notification email:", err);
    return Response.json(
      { error: "We couldn't confirm your RSVP right now. Please try again in a moment." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
