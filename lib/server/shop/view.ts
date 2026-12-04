// Turning saved books into what the screens draw.
import "server-only";
import type { Cover } from "@/components/shop/parts";
import type { Book, Photo } from "@/components/studio/model";
import { mediaUrl } from "@/lib/library";
import { findPhoto } from "../library";
import { photoIdsIn } from "./orders";

/** `urlFor` lets the public page point somewhere other than the owner-only /media. */
export async function coverOf(ownerId: string, title: string, book: Book, urlFor?: (id: string) => string): Promise<Cover> {
  const front = book.spreads[0].pages[1];
  const id = front.photos[0];
  const photo = id ? await findPhoto(ownerId, id) : null;
  const src = photo?.ready ? (urlFor ? (photo.hasThumb ? urlFor(photo.id) : null) : mediaUrl(photo, photo.hasThumb ? "thumb" : undefined)) : null;
  return { title, colour: front.bg, src };
}

/** The owner's photos used in a book, in the shape the page drawings expect. */
export async function photosOf(ownerId: string, book: Book): Promise<Photo[]> {
  const found = await Promise.all(photoIdsIn(book).map((id) => findPhoto(ownerId, id)));
  return found.flatMap((p) => {
    if (!p?.ready) return [];
    const drawable = p.contentType === "image/jpeg" || p.contentType === "image/png";
    if (!drawable && !p.hasThumb) return [];
    return [{ id: p.id, name: p.fileName, src: mediaUrl(p, drawable ? undefined : "thumb") }];
  });
}

/** For people who don't own the book: small copies only, which carry no camera location data. */
export async function publicPhotosOf(ownerId: string, book: Book, urlFor: (id: string) => string): Promise<Photo[]> {
  const found = await Promise.all(photoIdsIn(book).map((id) => findPhoto(ownerId, id)));
  return found.flatMap((p) => (p?.ready && p.hasThumb ? [{ id: p.id, name: "Photo", src: urlFor(p.id) }] : []));
}
