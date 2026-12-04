// Shared albums: what the browser and the server both need to know.

export type ShareMode = "view" | "add";

/** The most photos one guest may add to one album. */
export const GUEST_LIMIT = 500;
export const GUEST_TYPES = ["image/jpeg", "image/png", "image/heic", "image/heif"];

export const sharePath = (code: string) => `/a/${code}`;
export const shareMedia = (code: string, id: string) => `/a/media?code=${code}&id=${encodeURIComponent(id)}`;
