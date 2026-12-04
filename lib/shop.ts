// Books, prices, delivery and orders: types and rules shared by the browser and the server.

export const SIZES = { small: "Small square 20×20", medium: "Medium landscape 28×21", large: "Large square 30×30" } as const;
export const COVERS = { soft: "Softcover", hard: "Hardcover" } as const;
export const BANDS = [
  { max: 40, label: "20–40 pages" },
  { max: 60, label: "42–60 pages" },
  { max: 80, label: "62–80 pages" },
] as const;
export const MAX_PAGES = 80;
export const MAX_COPIES = 50;

export type SizeId = keyof typeof SIZES;
/** The shapes that can be ordered. Pages are only drawn 28 × 21 cm so far. */
export const OFFERED_SIZES: SizeId[] = ["medium"];
export type CoverId = keyof typeof COVERS;

/** Naira per copy, keyed "size.cover.band". A missing price means that option can't be ordered. */
export type Prices = Record<string, number>;
export const priceKey = (size: SizeId, cover: CoverId, band: number) => `${size}.${cover}.${band}`;
export const bandOf = (pages: number) => BANDS.findIndex((b) => pages <= b.max);

export const STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo",
  "Ekiti", "Enugu", "FCT Abuja", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
  "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

/** An empty `states` list means "everywhere not named by another zone". */
export type Zone = { id: string; name: string; states: string[]; price: number | null; days: string };
export const zoneFor = (zones: Zone[], state: string) => zones.find((z) => z.states.includes(state)) ?? zones.find((z) => !z.states.length) ?? null;

export type Address = { id: string; label: string; name: string; phone: string; line: string; city: string; state: string };
export const addressText = (a: Address) => `${a.line}, ${a.city}, ${a.state} · ${a.phone}`;

export const METHODS = { card: "Card", bank_transfer: "Bank transfer", ussd: "USSD" } as const;
export type Method = keyof typeof METHODS;

export const STATUS = {
  pending_payment: { label: "Not paid", tone: "warn" },
  paid: { label: "Paid", tone: "lime" },
  sent_to_print: { label: "Sent to print", tone: "lavender" },
  printing: { label: "Printing", tone: "sun" },
  shipped: { label: "Shipped", tone: "forest" },
  delivered: { label: "Delivered", tone: "good" },
  cancelled: { label: "Cancelled", tone: "bad" },
} as const;
export type Status = keyof typeof STATUS;

/** The path an order normally takes. */
export const STEPS: Status[] = ["paid", "sent_to_print", "printing", "shipped", "delivered"];
export const nextStatus = (s: Status): Status | null => (STEPS.includes(s) ? STEPS[STEPS.indexOf(s) + 1] ?? null : null);
/** Once an order is sent to print it can't be cancelled, but the courier can still be redirected. */
export const canCancel = (s: Status) => s === "pending_payment" || s === "paid";
export const canChangeAddress = (s: Status) => canCancel(s) || s === "sent_to_print" || s === "printing";

export type Order = {
  id: string;
  ownerId: string;
  bookId: string;
  bookCode: string;
  version: number;
  title: string;
  size: SizeId;
  cover: CoverId;
  pages: number;
  copies: number;
  address: Address;
  zone: string;
  unitPrice: number;
  delivery: number;
  total: number;
  method: Method;
  email: string;
  status: Status;
  events: { status: Status; at: string }[];
  createdAt: string;
  /** Set when money was taken for an order that was then cancelled. */
  refundDue?: boolean;
  paymentRef: string;
  /** What the bank said about the last payment that failed. */
  failure?: string;
  /** Taken off the books by a discount code. `total` is already after it. */
  discount?: number;
  discountCode?: string;
  courier?: string;
  tracking?: string;
  /** A refund is being asked of Paystack right now. */
  refunding?: boolean;
  refundedAt?: string;
  /** Each time the job was sent to the printer, oldest first. */
  printSends?: PrintSend[];
};

export type PrintSend = { at: string; by: string; how: string; reason: string };

export type Discount = {
  code: string;
  kind: "percent" | "amount";
  value: number;
  /** yyyy-mm-dd, or empty for no end. */
  until: string;
  /** 0 for no limit. */
  maxUses: number;
  oncePerPerson: boolean;
  on: boolean;
  createdAt: string;
};

export type Notification = { id: string; title: string; text: string; at: string; href: string; read: boolean };

export type Role = "owner" | "operations" | "support" | "marketing";
export const ROLES: Record<Role, string> = { owner: "Owner", operations: "Operations", support: "Support", marketing: "Marketing" };
export type Permission = "orders.view" | "orders.update" | "pricing" | "customers" | "staff";
const GRANTS: Record<Role, Permission[]> = {
  owner: ["orders.view", "orders.update", "pricing", "customers", "staff"],
  operations: ["orders.view", "orders.update", "pricing"],
  support: ["orders.view"],
  marketing: ["customers"],
};
export const can = (role: Role, what: Permission) => GRANTS[role].includes(what);
export type Staff = { email: string; name: string; role: Role; active: boolean; joined: boolean };

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

const TZ = "Africa/Lagos";
export const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: TZ });

const CODE_LETTERS = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
/** Accepts a typed or scanned book ID, with or without dashes, or a link containing one. */
export function parseBookCode(raw: string): string | null {
  const fromLink = /[?&]code=([^&#\s]+)/.exec(raw)?.[1] ?? raw;
  const clean = fromLink.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^NC/, "");
  if (clean.length !== 8 || [...clean].some((c) => !CODE_LETTERS.includes(c))) return null;
  return `NC-${clean.slice(0, 4)}-${clean.slice(4)}`;
}
export const codeFrom = (bytes: Uint8Array) => parseBookCode([...bytes.slice(0, 8)].map((b) => CODE_LETTERS[b % CODE_LETTERS.length]).join(""))!;
