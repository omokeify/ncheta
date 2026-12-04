// Emails to the team about orders that need someone to act.
import "server-only";
import { can, naira, type Order } from "@/lib/shop";
import { sendEmails } from "../email";
import type { Email } from "../mail/layout";
import { staffList } from "./staff";

/** Everyone who can move orders along, and the first owner. */
async function fulfillers() {
  const team = (await staffList()).filter((s) => s.active && can(s.role, "orders.update")).map((s) => s.email);
  const owner = process.env.NCHETA_OWNER_EMAIL?.trim().toLowerCase();
  return [...new Set(owner ? [...team, owner] : team)];
}

export async function alertTeam(about: "paid" | "refund", order: Order) {
  try {
    const paid = about === "paid";
    const email: Email = {
      subject: paid ? `New paid order ${order.id}` : `Refund due on order ${order.id}`,
      preheader: `${order.title} · ${naira(order.total)}`,
      eyebrow: "Team console",
      title: paid ? "A new order to print." : "Someone is owed a refund.",
      blocks: [
        { type: "details", rows: [["Order", order.id], ["Book", `${order.title} × ${order.copies}`], ["Total", naira(order.total)], ["State", order.address.state]] },
        { type: "button", label: "Open the order", path: `/admin/orders/detail?order=${order.id}` },
      ],
      why: "You’re getting this because you handle orders in the Ncheta console.",
    };
    await sendEmails((await fulfillers()).map((to) => ({ to, email })));
  } catch (error) {
    // The order itself is saved; a missed alert must not fail the payment.
    console.error("[ncheta] team not alerted:", error);
  }
}
