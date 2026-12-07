// Where to send someone after they log in, when they came from somewhere in particular.
import "server-only";
import { cookies } from "next/headers";
import { PAGE_HEADER } from "../page-header";

export { PAGE_HEADER };

export const NEXT = "ncheta_next";

// Only pages of this app, so a link can't send a person to another site after logging in.
const SECTIONS = new Set(
  "studio create design library account books order orders events notifications albums cards recap whatsapp chip-in clean-up on-this-day gift voices restore family-tree abroad language invite download".split(" "),
);

// A shared album too, so a guest who logs in comes back to it.
const ALBUM = /^\/a\/[\w-]{16}$/;

// One slash, a name, then plain path parts and perhaps a query. No "//", "\\" or "..".
const PAGE = /^\/([a-z0-9-]+)(\/[\w-]+)*(\?[\w%&=.+~-]*)?$/;

export function allowedNext(to: string | null | undefined) {
  if (!to || to.length > 500) return null;
  if (ALBUM.test(to)) return to;
  const section = PAGE.exec(to)?.[1];
  return section && SECTIONS.has(section) ? to : null;
}

export async function takeNext() {
  const store = await cookies();
  const to = allowedNext(store.get(NEXT)?.value);
  if (to) store.delete(NEXT);
  return to;
}
