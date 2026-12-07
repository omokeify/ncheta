// What the team can change on the landing page. Callers must check the staff member's role first.
import "server-only";
import { DEFAULT_HEADER, headerHref, type HeaderLinks } from "@/lib/messages";
import { store } from "./store";

/** The saved links, or the usual ones. Anything saved that is no longer safe to show is dropped. */
export async function headerLinks(): Promise<HeaderLinks> {
  try {
    const saved = (await store().get<{ values: HeaderLinks }>("settings", "header"))?.values;
    if (!saved) return DEFAULT_HEADER;
    const links = saved.links.flatMap((l) => (headerHref(l.href) ? [{ label: String(l.label).slice(0, 24), href: l.href }] : []));
    return headerHref(saved.buttonHref) ? { links, buttonLabel: String(saved.buttonLabel).slice(0, 24), buttonHref: saved.buttonHref } : DEFAULT_HEADER;
  } catch (error) {
    console.error("[ncheta]", error);
    return DEFAULT_HEADER;
  }
}

export const saveHeaderLinks = (values: HeaderLinks) => store().update("settings", "header", () => ({ values }));
