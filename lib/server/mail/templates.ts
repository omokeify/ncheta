// What each email says. The look is in layout.ts.
import { COVERS, SIZES, STATUS, STEPS, naira, type Order, type Status } from "../../shop";
import type { Email } from "./layout";

const ACCOUNT_LINKS: Email["links"] = [["Help", "/faqs"], ["Your orders", "/orders"], ["Contact us", "/contact"]];
const PUBLIC_LINKS: Email["links"] = [["Help", "/faqs"], ["Contact us", "/contact"]];
const HAS_ACCOUNT = "You’re getting this because you have an Ncheta account.";
const CAN_TURN_OFF = "You can turn these emails off in your account.";

/** E-01. Nothing the person typed goes in, so the form can't be used to send others a message. */
export const waitlist = (): Email => ({
  subject: "You’re on the Ncheta waitlist",
  preheader: "We’ll WhatsApp you the day Ncheta opens in your city.",
  numeral: "01",
  eyebrow: "Waitlist",
  title: "You’re on the list.",
  blocks: [
    { type: "text", text: "Thank you for joining early. Ncheta turns the photos on your phone into a printed book you can hold, with a digital copy that’s kept for good." },
    { type: "steps", steps: [
      ["Upload", "Photos straight from your phone."],
      ["Design", "Pick a style. We lay out the pages for you."],
      ["Hold it", "Printed in Nigeria and delivered to your door."],
    ] },
    { type: "text", text: "We’ll WhatsApp you the day Ncheta opens in your city." },
  ],
  why: "You’re getting this because this address joined the Ncheta waitlist. If you didn’t sign up, you can ignore it.",
  links: PUBLIC_LINKS,
});

/** E-04. */
export const signInCode = (code: string): Email => ({
  subject: `Your Ncheta code: ${code}`,
  preheader: "Enter it in Ncheta to log in.",
  eyebrow: "Log in",
  title: "Here’s your code.",
  blocks: [
    { type: "code", code },
    { type: "text", text: "Enter it on the log-in screen. If you didn’t ask for it, you can ignore this email." },
    { type: "note", tone: "warn", text: "Never share this code. Ncheta staff will never ask you for it, not even on WhatsApp." },
  ],
  why: "You’re getting this because someone asked to log in to Ncheta with this address.",
  links: PUBLIC_LINKS,
});

/** E-03, with a code where the design has a button. */
export const addEmailCode = (code: string): Email => ({
  subject: "Confirm your email address",
  preheader: "Enter the code to add this address to your account.",
  eyebrow: "One more step",
  title: "Confirm your email.",
  blocks: [
    { type: "code", code, caption: "This code works for 10 minutes." },
    { type: "text", text: "Enter it in Ncheta so we know this address is yours. If you didn’t ask for it, you can ignore this email." },
    { type: "note", tone: "warn", text: "Never share this code. Ncheta staff will never ask you for it, not even on WhatsApp." },
  ],
  why: "You’re getting this because someone is adding this address to an Ncheta account.",
  links: PUBLIC_LINKS,
});

/* ---------- The team. Built from the design's blocks; it has no board of its own for these. ---------- */

// What each role opens in the console, matching the permissions in lib/shop.
const OPENS: Record<string, string> = {
  Owner: "Everything in the console",
  Operations: "Orders, prices, discounts and shared links",
  Support: "Orders and customer pages, to look at",
  Marketing: "The waitlist, customers and messages",
};

export const staffInvite = (by: string, role: string): Email => ({
  subject: "You’ve been added to the Ncheta team",
  preheader: `${by} added you as ${role}. Here’s how to log in.`,
  numeral: "01",
  eyebrow: "Team console",
  title: "Welcome to the team.",
  blocks: [
    { type: "text", text: `${by} added you to the Ncheta team console.` },
    { type: "details", rows: [["Your role", role], ...(OPENS[role] ? [["You can open", OPENS[role]] as [string, string]] : []), ["Invited by", by]] },
    { type: "steps", steps: [
      ["Open the console", "Use the button below."],
      ["Enter your email", "The address this message came to."],
      ["Type your code", "We email you a new one each time. There’s no password."],
    ] },
    { type: "button", label: "Open the console", path: "/admin/login" },
    { type: "note", tone: "info", text: "If you weren’t expecting this, ignore it. Nobody can log in without a code sent to this address." },
  ],
  why: "You’re getting this because a team member added this address to the Ncheta console.",
});

export const staffCode = (code: string): Email => ({
  subject: `Your Ncheta team code: ${code}`,
  preheader: "Enter it to open the team console.",
  eyebrow: "Team console",
  title: "Your console code.",
  blocks: [
    { type: "code", code },
    { type: "text", text: "Enter it on the team log-in screen." },
    { type: "button", label: "Go to team log-in", path: "/admin/login" },
    { type: "note", tone: "warn", text: "This code opens customer orders and details. Never share it, not even with a teammate." },
    { type: "text", text: "Didn’t ask for it? Ignore this email and tell the account owner." },
  ],
  why: "You’re getting this because someone asked to log in to the team console with this address.",
});

/** Any notification without a design of its own, such as a message from the team. */
export const message = (title: string, text: string, path: string): Email => ({
  subject: `Ncheta: ${title}`,
  preheader: text.slice(0, 90),
  eyebrow: "Notification",
  title,
  blocks: [
    { type: "text", text },
    { type: "button", label: "Open in Ncheta", path },
  ],
  why: `${HAS_ACCOUNT} ${CAN_TURN_OFF}`,
  links: ACCOUNT_LINKS,
});

/* ---------- Orders (E-10 to E-17) ---------- */

type Stage = "paid" | "sent_to_print" | "printing" | "shipped" | "delivered" | "cancelled";

const COPY: Record<Stage, { subject: (id: string) => string; title: string; preheader: string; text?: string }> = {
  paid: {
    subject: (id) => `Order ${id} confirmed`,
    title: "Thank you. Your book is on its way to print.",
    preheader: "We’ve received your payment.",
  },
  sent_to_print: {
    subject: () => "Your book is at the printer",
    title: "Your book is at the printer.",
    preheader: "It’s with our printer now.",
    text: "We’ve sent your book to our printer. We’ll email you when it ships.",
  },
  printing: {
    subject: () => "Your book is being printed",
    title: "Your book is being printed.",
    preheader: "We’ll email you when it ships.",
    text: "Printing and binding are under way. We’ll email you when it ships.",
  },
  shipped: {
    subject: () => "Shipped: your book is on its way",
    title: "Your book is on its way.",
    preheader: "Follow it from your order page.",
    text: "Keep your phone on, so the courier can reach you.",
  },
  delivered: {
    subject: () => "Delivered: your book is home",
    title: "Your book is home.",
    preheader: "Scan the QR code on it to open your digital copy.",
    text: "Scan the QR code on your book to open its digital copy. You can order it again at any time.",
  },
  cancelled: {
    subject: (id) => `Order ${id} was cancelled`,
    title: "Your order was cancelled.",
    preheader: "Nothing more will be printed.",
  },
};

const isStage = (status: Status): status is Stage => status in COPY;

export function orderUpdate(order: Order, days?: string): Email {
  const link = `/order/status?order=${order.id}`;
  const status: Stage = isStage(order.status) ? order.status : "paid";
  const copy = COPY[status];
  const copies = order.copies > 1 ? `${order.copies} copies` : "1 copy";
  const what = `${COVERS[order.cover]} · ${SIZES[order.size]}`;
  const to = [order.address.name, order.address.line, order.address.city, order.address.state].filter(Boolean).join(", ");

  const blocks: Email["blocks"] = [{ type: "cover", title: order.title, lines: [what, `${order.pages} pages · ${copies}`] }];
  if (status !== "cancelled") {
    // Payment done means the next step is the one in progress.
    const at = STEPS.indexOf(status);
    blocks.push({ type: "tracker", steps: STEPS.map((s) => STATUS[s].label), now: status === "paid" ? 1 : status === "delivered" ? STEPS.length : at });
  }
  if (status === "paid") {
    blocks.push(
      { type: "summary", heading: "Order summary", rows: [
        [`${order.title} × ${order.copies}`, naira(order.unitPrice * order.copies)],
        ...(order.discount ? [[`Code ${order.discountCode}`, `−${naira(order.discount)}`] as [string, string]] : []),
        [`Delivery · ${order.zone}`, naira(order.delivery)],
      ], total: ["Total paid", naira(order.total)] },
      { type: "details", rows: [["Delivering to", to], ...(days ? [["Expected", days] as [string, string]] : [])] },
    );
  }
  if (status === "shipped") {
    const courier: [string, string][] = [
      ...(order.courier ? [["Courier", order.courier] as [string, string]] : []),
      ...(order.tracking ? [["Tracking number", order.tracking] as [string, string]] : []),
    ];
    blocks.push({ type: "details", rows: [["To", to], ...courier, ...(days ? [["Delivery time", days] as [string, string]] : [])] });
  }
  if (copy.text) blocks.push({ type: "text", text: copy.text });
  if (status === "cancelled") {
    blocks.push(order.refundDue
      ? { type: "note", tone: "info", text: `We’ll refund your payment of ${naira(order.total)}.` }
      : { type: "text", text: "You haven’t been charged for it." });
  }
  blocks.push({ type: "button", label: status === "cancelled" ? "View order" : "Track my order", path: link });

  return {
    subject: copy.subject(order.id),
    preheader: copy.preheader,
    eyebrow: `Order ${order.id}`,
    title: copy.title,
    blocks,
    why: `You’re getting this because you placed order ${order.id} with Ncheta. ${CAN_TURN_OFF}`,
    links: ACCOUNT_LINKS,
  };
}

/** E-20. */
export const storageNearlyFull = (used: number, quota: number): Email => {
  const gb = (bytes: number) => `${Number((bytes / 1024 ** 3).toFixed(1))} GB`;
  return {
    subject: "Your storage is 80% full",
    preheader: "Nothing you’ve uploaded will be deleted.",
    eyebrow: "Storage",
    title: "You’re running out of space.",
    blocks: [
      { type: "meter", label: `${gb(used)} of ${gb(quota)} used`, percent: (used / quota) * 100 },
      { type: "text", text: "When storage is full you can’t upload new photos. Nothing you’ve uploaded will be deleted." },
      { type: "button", label: "Manage storage", path: "/account" },
    ],
    why: `${HAS_ACCOUNT} ${CAN_TURN_OFF}`,
    links: ACCOUNT_LINKS,
  };
};
