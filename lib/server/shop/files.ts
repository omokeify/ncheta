// Sends one of a customer's stored photos. Callers must already have checked that this viewer may see it.
import "server-only";
import { UserError } from "../config";
import { findPhoto } from "../library";
import { downloadUrl, readLocal, storedSize } from "../storage";

type Send = { download?: string; /** The browser's Range header, so video can be sent in pieces. */ range?: string | null };

/** Sends one stored file, whatever it is. */
export async function sendFile(ownerId: string, id: string, variant: "thumb" | "original", contentType: string, { download, range }: Send = {}) {
  const link = await downloadUrl(ownerId, id, variant);
  // The link expires, and access can be taken away, so the redirect is not kept.
  if (link) return new Response(null, { status: 302, headers: { location: link, "cache-control": "private, no-store" } });
  const size = await storedSize(ownerId, id, variant);
  if (size === null) throw new UserError("Not found.", 404);
  const headers: Record<string, string> = {
    "content-type": contentType,
    "cache-control": "private, no-store",
    "x-content-type-options": "nosniff",
    "accept-ranges": "bytes",
  };
  if (download) headers["content-disposition"] = `attachment; filename*=UTF-8''${encodeURIComponent(download)}`;
  // Safari only plays video and sound if the server can send them in pieces.
  const asked = range?.match(/^bytes=(\d+)-(\d*)$/);
  if (asked) {
    const start = Number(asked[1]);
    const end = Math.min(asked[2] ? Number(asked[2]) : size - 1, size - 1);
    if (start > end) return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
    headers["content-range"] = `bytes ${start}-${end}/${size}`;
    headers["content-length"] = String(end - start + 1);
    return new Response(await readLocal(ownerId, id, variant, { start, end }), { status: 206, headers });
  }
  headers["content-length"] = String(size);
  return new Response(await readLocal(ownerId, id, variant), { headers });
}

export async function sendPhoto(ownerId: string, id: string, variant: "thumb" | "original", asDownload = false, range?: string | null) {
  const photo = await findPhoto(ownerId, id);
  if (!photo?.ready || (variant === "thumb" && !photo.hasThumb)) throw new UserError("Not found.", 404);
  return sendFile(ownerId, photo.id, variant, variant === "thumb" ? "image/jpeg" : photo.contentType, {
    download: asDownload ? `${photo.id}-${photo.fileName}` : undefined,
    range,
  });
}
