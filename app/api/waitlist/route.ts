import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { normalisePhone, validateWaitlist, type WaitlistInput } from "@/lib/waitlist";

// Development storage only: one JSON line per sign-up in .data/ (git-ignored).
// A serverless host does not keep these files, so connect the database before going live.
export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production" && !process.env.ALLOW_FILE_WAITLIST) {
    return Response.json({ error: "Waitlist storage is not configured" }, { status: 503 });
  }
  const body = (await request.json().catch(() => null)) as Partial<WaitlistInput> | null;
  const input: WaitlistInput = {
    name: String(body?.name ?? ""),
    email: String(body?.email ?? ""),
    phone: String(body?.phone ?? ""),
    marketing: body?.marketing === true,
    source: String(body?.source ?? "direct").slice(0, 60) || "direct",
  };
  const errors = validateWaitlist(input);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 });

  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  const record = {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: `+234${normalisePhone(input.phone)}`,
    marketingConsent: input.marketing,
    source: input.source,
    joinedAt: new Date().toISOString(),
  };
  await appendFile(path.join(dir, "waitlist.jsonl"), JSON.stringify(record) + "\n", "utf8");
  return Response.json({ ok: true }, { status: 201 });
}
