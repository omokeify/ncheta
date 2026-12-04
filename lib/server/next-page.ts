// Where to send someone after they log in, when they came from somewhere in particular.
import "server-only";
import { cookies } from "next/headers";

export const NEXT = "ncheta_next";

// Only these, so a link can't send a person to another site after logging in.
const ALLOWED = ["/studio", "/create/photos", "/cards"];

export const allowedNext = (to: string | null | undefined) => (to && ALLOWED.includes(to) ? to : null);

export async function takeNext() {
  const store = await cookies();
  const to = allowedNext(store.get(NEXT)?.value);
  if (to) store.delete(NEXT);
  return to;
}
