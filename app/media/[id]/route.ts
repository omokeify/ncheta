// Shows a photo to its owner and nobody else.
import { UserError } from "@/lib/server/config";
import { requireApiUser } from "@/lib/server/data";
import { handle } from "@/lib/server/http";
import { findPhoto } from "@/lib/server/library";
import { downloadUrl, readLocal, storedSize } from "@/lib/server/storage";

export function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    const user = await requireApiUser();
    const photo = await findPhoto(user.id, (await params).id);
    const thumb = new URL(request.url).searchParams.get("size") === "thumb";
    if (!photo?.ready || (thumb && !photo.hasThumb)) throw new UserError("Not found.", 404);
    const variant = thumb ? "thumb" : "original";

    const link = await downloadUrl(user.id, photo.id, variant);
    if (link) return new Response(null, { status: 302, headers: { location: link, "cache-control": "private, max-age=3000" } });

    const size = await storedSize(user.id, photo.id, variant);
    if (size === null) throw new UserError("Not found.", 404);
    const headers: Record<string, string> = {
      "content-type": thumb ? "image/jpeg" : photo.contentType,
      "cache-control": "private, max-age=3000",
      "x-content-type-options": "nosniff",
      "accept-ranges": "bytes",
    };

    // Safari only plays video if the server can send it in pieces.
    const asked = request.headers.get("range")?.match(/^bytes=(\d+)-(\d*)$/);
    if (asked) {
      const start = Number(asked[1]);
      const end = Math.min(asked[2] ? Number(asked[2]) : size - 1, size - 1);
      if (start > end) return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
      headers["content-range"] = `bytes ${start}-${end}/${size}`;
      headers["content-length"] = String(end - start + 1);
      return new Response(await readLocal(user.id, photo.id, variant, { start, end }), { status: 206, headers });
    }
    headers["content-length"] = String(size);
    return new Response(await readLocal(user.id, photo.id, variant), { headers });
  });
}
