import nodemailer, { type Transporter } from "nodemailer";

// Sends through Mo's existing Namecheap Private Email mailbox rather than
// adding a new transactional-email vendor. Host/port default to Namecheap
// Private Email's standard SMTP settings (mail.privateemail.com:587,
// STARTTLS) — only the mailbox credentials need to be supplied via env
// vars. Returns { sent: false } instead of throwing when unconfigured, so
// callers can fall back to a server log rather than hard-failing every
// submission before the mailbox is wired up.
let cachedTransporter: Transporter | null = null;

function getTransporter(): Transporter | null {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;

  if (!cachedTransporter) {
    const host = process.env.SMTP_HOST || "mail.privateemail.com";
    const port = Number(process.env.SMTP_PORT || "587");
    cachedTransporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }
  return cachedTransporter;
}

export function isMailerConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

export async function sendMail(opts: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}) {
  const transporter = getTransporter();
  if (!transporter) return { sent: false as const, reason: "SMTP not configured" };

  const from = process.env.SMTP_USER!;
  await transporter.sendMail({
    from,
    to: opts.to,
    subject: opts.subject,
    text: opts.text,
    replyTo: opts.replyTo || undefined,
  });
  return { sent: true as const };
}
