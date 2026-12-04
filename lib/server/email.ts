// Email through Resend. Sending needs RESEND_API_KEY and NCHETA_EMAIL_FROM (an address on a verified domain).
import "server-only";

const key = process.env.RESEND_API_KEY;
const from = process.env.NCHETA_EMAIL_FROM;

export const emailReady = !!(key && from);

/** Returns false rather than throwing: a missed email must not undo what the person just did. */
export async function sendEmail(to: string, subject: string, text: string): Promise<boolean> {
  if (!emailReady) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to, subject, text }),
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
