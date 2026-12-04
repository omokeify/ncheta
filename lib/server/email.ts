// Email through Resend. Sending needs RESEND_API_KEY and NCHETA_EMAIL_FROM (an address on a verified domain).
import "server-only";
import { render, type Email } from "./mail/layout";

const key = process.env.RESEND_API_KEY;
const from = process.env.NCHETA_EMAIL_FROM;
const replyTo = process.env.NCHETA_REPLY_TO;

export const emailReady = !!(key && from);

/** Where links and pictures in an email point. Vercel's own address stands in until NCHETA_SITE_URL is set. */
function siteUrl() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return (process.env.NCHETA_SITE_URL || (host ? `https://${host}` : "")).replace(/\/$/, "");
}

/** Returns false rather than throwing: a missed email must not undo what the person just did. */
export async function sendEmail(to: string, email: Email): Promise<boolean> {
  if (!emailReady) return false;
  try {
    const { subject, html, text } = render(email, { site: siteUrl(), replies: !!replyTo });
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to, subject, html, text, ...(replyTo && { reply_to: replyTo }) }),
      signal: AbortSignal.timeout(5000),
    });
    // The status only, never the address.
    if (!res.ok) console.error("[ncheta] email not sent:", res.status);
    return res.ok;
  } catch (error) {
    console.error("[ncheta] email not sent:", error instanceof Error ? error.message : error);
    return false;
  }
}
