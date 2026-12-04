import { emailReady, sendEmail } from "@/lib/server/email";
import { normalisePhone, validateWaitlist, type WaitlistInput } from "@/lib/waitlist";
import { saveSignup } from "@/lib/waitlist-store";

const unavailable = () => Response.json({ error: "We couldn’t save your sign-up. Please try again later." }, { status: 503 });

// Nothing the person typed goes into the email, so the form can't be used to send others a message.
const WELCOME = `You’re on the Ncheta waitlist.

We’ll WhatsApp you the day Ncheta opens in your city.

If you didn’t sign up, you can ignore this email.`;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as (Partial<WaitlistInput> & { website?: unknown }) | null;
  // A field people never see. Only a form-filling bot writes in it, so say yes and keep nothing.
  if (body?.website) return Response.json({ ok: true, emailed: false }, { status: 201 });
  const input: WaitlistInput = {
    name: String(body?.name ?? "").slice(0, 120),
    email: String(body?.email ?? "").slice(0, 200),
    phone: String(body?.phone ?? "").slice(0, 30),
    marketing: body?.marketing === true,
    source: String(body?.source ?? "direct").slice(0, 60) || "direct",
  };
  const errors = validateWaitlist(input);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 });

  const email = input.email.trim().toLowerCase();
  let added: boolean;
  try {
    added = await saveSignup({
      name: input.name.trim(),
      email,
      phone: `+234${normalisePhone(input.phone)}`,
      marketingConsent: input.marketing,
      source: input.source,
      joinedAt: new Date().toISOString(),
    });
  } catch (error) {
    // Log the reason only, never the person's details.
    console.error("Waitlist save failed:", error instanceof Error ? error.message : error);
    return unavailable();
  }
  // Only a new sign-up is emailed. Signing up again answers the same way, so it doesn't reveal who is on the list.
  const emailed = added ? await sendEmail(email, "You’re on the Ncheta waitlist", WELCOME) : emailReady;
  return Response.json({ ok: true, emailed }, { status: 201 });
}
