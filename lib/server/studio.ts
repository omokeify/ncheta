// The account's photos, in the shape the Studio draws them.
import "server-only";
import type { Photo } from "@/components/studio/model";
import { mediaUrl } from "@/lib/library";
import { library } from "./library";

export async function studioPhotos(ownerId: string): Promise<Photo[]> {
  const { photos } = await library(ownerId);
  return photos.flatMap((p) => {
    if (p.kind !== "image") return [];
    // Most browsers cannot draw HEIC, so those are shown by their small copy.
    const drawable = p.contentType === "image/jpeg" || p.contentType === "image/png";
    if (!drawable && !p.hasThumb) return [];
    const thumb = p.hasThumb ? mediaUrl(p, "thumb") : mediaUrl(p);
    return [{ id: p.id, name: p.fileName, src: drawable ? mediaUrl(p) : thumb, thumb }];
  });
}
