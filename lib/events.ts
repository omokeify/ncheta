// Event albums and phone uploads: what the browser and the server both need to know.

/** Cookies a guest's browser sets, so it can carry on its own uploads and be thanked by name. */
export const GUEST_ID = "ncheta_guest";
export const GUEST_NAME = "ncheta_guest_name";

export const DROP_TYPES = ["image/jpeg", "image/png", "image/heic", "image/heif"];
export const DROP_MAX_BYTES = 25 * 1024 ** 2;
export const EVENT_LIMIT = 2000;
export const GUEST_LIMIT = 100;
export const PHONE_LIMIT = 200;
export const PHONE_MINUTES = 15;

export const eventPath = (code: string) => `/e/${code}`;
export const eventMedia = (code: string, id: string) => `/e/media?code=${code}&id=${encodeURIComponent(id)}`;
export const phonePath = (code: string) => `/p/${code}`;
/** Where a guest's browser sends files: "e" for an event, "p" for a phone upload. */
export const dropBase = (kind: "e" | "p", code: string) => `/api/drop/${kind}/${code}`;

export type PhotoState = "pending" | "shown" | "hidden";

/** "14.02.2027", the way the table card writes it. */
export const dotted = (date: string) => date.split("-").reverse().join(".");
