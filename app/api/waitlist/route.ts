import { normalisePhone, validateWaitlist, type WaitlistInput } from "@/lib/waitlist";
import { saveSignup } from "@/lib/waitlist-store";

const unavailable = () => Response.json({ error: "We couldn’t save your sign-up. Please try again later." }, { status: 503 });

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Partial<WaitlistInput> | null;
  const input: WaitlistInput = {
    name: String(body?.name ?? "").slice(0, 120),
    email: String(body?.email ?? "").slice(0, 200),
    phone: String(body?.phone ?? "").slice(0, 30),
    marketing: body?.marketing === true,
    source: String(body?.source ?? "direct").slice(0, 60) || "direct",
  };
  const errors = validateWaitlist(input);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 });

  try {
    const saved = await saveSignup({
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      phone: `+234${normalisePhone(input.phone)}`,
      marketingConsent: input.marketing,
      source: input.source,
      joinedAt: new Date().toISOString(),
    });
    if (!saved) return unavailable();
  } catch (error) {
    // Log the reason only, never the person's details.
    console.error("Waitlist save failed:", error instanceof Error ? error.message : error);
    return unavailable();
  }
  return Response.json({ ok: true }, { status: 201 });
}
