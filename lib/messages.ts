// Announcements and messages from the team: types shared by the console and the site.

export const ALIGNS = { left: "Left", center: "Centre", right: "Right" } as const;
export type Align = keyof typeof ALIGNS;

/** How the banner looks. Announcements saved before these were chosen lack them, and get the defaults. */
export type Look = { align: Align; fade: boolean; colour: string };
export const DEFAULT_LOOK: Look = { align: "left", fade: true, colour: "#B2FA63" };

export type Announcement = { id: string; text: string; href: string; linkLabel: string; until: string; on: boolean; by: string } & Partial<Look>;

/** The links across the top of the landing page, and its button. */
export type HeaderLinks = { links: { label: string; href: string }[]; buttonLabel: string; buttonHref: string };
export const DEFAULT_HEADER: HeaderLinks = {
  links: [
    { label: "How it works", href: "#how" },
    { label: "Reprint promise", href: "#reprint" },
    { label: "FAQs", href: "#faq" },
  ],
  buttonLabel: "Join the waitlist",
  buttonHref: "/waitlist",
};

/** A page on this site, or a place on the landing page (#how). Null for anything else. */
export function headerHref(raw: string): string | null {
  const href = raw.trim();
  return /^#[\w-]{1,40}$/.test(href) ? href : href.startsWith("/") ? sitePath(href) || null : null;
}

export const AUDIENCES = { customers: "All customers", waitlist: "The waitlist", everyone: "Customers and the waitlist", one: "One person" } as const;
export type Audience = keyof typeof AUDIENCES;

/** News goes only to people who agreed to marketing. A service notice goes to everyone chosen. */
export const KINDS = { news: "News or offer", service: "Service notice" } as const;
export type Kind = keyof typeof KINDS;

export type Broadcast = {
  id: string;
  title: string;
  text: string;
  href: string;
  audience: Audience;
  /** The address, when the audience is one person. */
  to: string;
  kind: Kind;
  inApp: boolean;
  email: boolean;
  by: string;
  at: string;
  people: number;
  /** How it went. Missing while it is waiting or still being sent. */
  result?: { notified: number; emailed: number; failed: number };
  /** When it should go. Missing for one sent straight away. */
  sendAt?: string;
  /** Set once sending has begun, so it can only begin once. */
  startedAt?: string;
  cancelled?: boolean;
  /** Addresses an email didn't reach, kept for trying again. */
  failedTo?: string[];
};

/** A path on this site, or nothing. Returns null for anything else, such as another website. */
export function sitePath(raw: string): string | null {
  const path = raw.trim();
  if (!path) return "";
  return /^\/(?![/\\])[^\s\\]*$/.test(path) ? path : null;
}
