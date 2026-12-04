// Sends one of a customer's stored photos. Callers must already have checked that this viewer may see it.
import "server-only";
import { UserError } from "../config";
import { findPhoto } from "../library";
import { downloadUrl, readLocal, storedSize } from "../storage";

export async function sendPhoto(ownerId: string, id: string, variant: "thumb" | "original", asDownload = false) {
  const photo = await findPhoto(ownerId, id);
  if (!photo?.ready || (variant === "thumb" && !photo.hasThumb)) throw new UserError("Not found.", 404);
  const link = await downloadUrl(ownerId, photo.id, variant);
  // The link expires, and access can be taken away, so the redirect is not kept.
  if (link) return new Response(null, { status: 302, headers: { location: link, "cache-control": "private, no-store" } });
  const size = await storedSize(ownerId, photo.id, variant);
  if (size === null) throw new UserError("Not found.", 404);
  const headers: Record<string, string> = {
    "content-type": variant === "thumb" ? "image/jpeg" : photo.contentType,
    "content-length": String(size),
    "cache-control": "private, no-store",
    "x-content-type-options": "nosniff",
  };
  if (asDownload) headers["content-disposition"] = `attachment; filename*=UTF-8''${encodeURIComponent(`${photo.id}-${photo.fileName}`)}`;
  return new Response(await readLocal(ownerId, photo.id, variant), { headers });
}
