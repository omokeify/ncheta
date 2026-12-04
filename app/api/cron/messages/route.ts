import { sendDue } from "@/lib/server/shop/messages";

export const maxDuration = 300;

/** Run once a day by Vercel (see vercel.json). It can only send what the team has already scheduled. */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) return new Response(null, { status: 401 });
  await sendDue();
  return Response.json({ ok: true });
}
