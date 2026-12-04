import { liveAnnouncement } from "@/lib/server/shop/messages";

/** Asked for by the banner, so ordinary pages don't have to read the database to be drawn. */
export async function GET() {
  try {
    const a = await liveAnnouncement();
    return Response.json(a ? { id: a.id, text: a.text, href: a.href, linkLabel: a.linkLabel } : null, {
      headers: { "cache-control": "public, max-age=0, s-maxage=60" },
    });
  } catch (error) {
    console.error("[ncheta]", error);
    return Response.json(null);
  }
}
