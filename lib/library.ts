// Types and rules for the photo library, shared by the browser and the server.

export const QUOTA_BYTES = 5 * 1024 ** 3;
export const MAX_IMAGE_BYTES = 50 * 1024 ** 2;
export const MAX_VIDEO_BYTES = 1024 ** 3;
export const MAX_THUMB_BYTES = 1024 ** 2;

// Only these are stored and served back. Anything else (SVG, HTML) could run script.
export const ACCEPTED: Record<string, "image" | "video"> = {
  "image/jpeg": "image",
  "image/png": "image",
  "image/heic": "image",
  "image/heif": "image",
  "video/mp4": "video",
  "video/quicktime": "video",
};

const BY_EXTENSION: Record<string, string> = {
  jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", heic: "image/heic", heif: "image/heif",
  mp4: "video/mp4", mov: "video/quicktime",
};

/** Browsers often leave the type blank for HEIC, so fall back to the file's extension. */
export function contentTypeOf(name: string, type: string): string | null {
  if (ACCEPTED[type]) return type;
  return BY_EXTENSION[name.split(".").pop()?.toLowerCase() ?? ""] ?? null;
}

export type User = {
  id: string;
  /** Phone number in +234… form, or null for people who use email. */
  phone: string | null;
  email: string | null;
  name: string;
  marketingConsent: boolean;
};

export type Photo = {
  id: string;
  kind: "image" | "video";
  contentType: string;
  bytes: number;
  fileName: string;
  takenAt: string;
  hasThumb: boolean;
};

export type Album = { id: string; name: string; createdAt: string; photoIds: string[] };

export function mediaUrl(photo: Photo, size: "thumb" | "full" = "full") {
  return `/media/${photo.id}${size === "thumb" ? "?size=thumb" : ""}`;
}

/** What to show in a grid. HEIC without a thumbnail can't be drawn by most browsers. */
export function previewUrl(photo: Photo): string | null {
  if (photo.hasThumb) return mediaUrl(photo, "thumb");
  return photo.contentType === "image/jpeg" || photo.contentType === "image/png" ? mediaUrl(photo) : null;
}

export function gigabytes(bytes: number) {
  return bytes / 1024 ** 3;
}

export function countLabel(photos: Photo[]) {
  const videos = photos.filter((p) => p.kind === "video").length;
  const images = photos.length - videos;
  const part = (n: number, word: string) => `${n.toLocaleString("en-GB")} ${word}${n === 1 ? "" : "s"}`;
  return [images || !videos ? part(images, "photo") : "", videos ? part(videos, "video") : ""].filter(Boolean).join(" · ");
}

// Fixed locale and time zone so the server and browser print the same date.
const TZ = "Africa/Lagos";
export const monthOf = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: TZ });
export const dayOf = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: TZ });
export const timeOf = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TZ });

export type Target = { kind: "phone" | "email"; value: string };

/** Nigerian numbers may be typed as 0803…; everyone else includes their country code. */
export function parseTarget(kind: "phone" | "email", raw: string): Target | null {
  const value = raw.trim();
  if (kind === "email") {
    const email = value.toLowerCase();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254 ? { kind, value: email } : null;
  }
  let phone = value.replace(/[\s().-]/g, "");
  if (/^0\d{10}$/.test(phone)) phone = "+234" + phone.slice(1);
  else if (phone.startsWith("00")) phone = "+" + phone.slice(2);
  return /^\+[1-9]\d{7,14}$/.test(phone) ? { kind, value: phone } : null;
}
