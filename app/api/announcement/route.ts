import { after } from "next/server";
import { DEFAULT_LOOK } from "@/lib/messages";
import { liveAnnouncement, sendDue } from "@/lib/server/shop/messages";

/** Asked for by the banner, so ordinary pages don't have to read the database to be drawn. */
export async function GET() {
  // Visitors keep scheduled messages moving between the daily runs.
  after(() => sendDue().catch((error) => console.error("[ncheta]", error)));
  try {
    const a = await liveAnnouncement();
    return Response.json(a ? { id: a.id, text: a.text, href: a.href, linkLabel: a.linkLabel, ...DEFAULT_LOOK, ...Object.fromEntries(Object.entries({ align: a.align, fade: a.fade, colour: a.colour }).filter(([, v]) => v !== undefined)) } : null, {
      headers: { "cache-control": "public, max-age=0, s-maxage=60" },
    });
  } catch (error) {
    console.error("[ncheta]", error);
    return Response.json(null);
  }
}
