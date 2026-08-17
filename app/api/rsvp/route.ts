const EXPERIENCE_VALUES = new Set(["new", "some", "active"]);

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

  // No email/CRM/database provider is configured for this project yet
  // (see app/api/shopify/cart/route.ts for the only other backend
  // integration currently in the codebase). Logging server-side keeps this
  // a real, validated endpoint rather than a client-side illusion of
  // success — RSVPs land in Vercel's function logs until a real
  // destination (email service, spreadsheet, CRM) is connected.
  console.log("[austin-link-up-rsvp]", {
    name,
    phone,
    email: email || null,
    experience,
    receivedAt: new Date().toISOString(),
  });

  return Response.json({ ok: true });
}
