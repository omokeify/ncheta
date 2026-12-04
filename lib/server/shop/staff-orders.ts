// What the team may do to an order beyond moving it forward. Callers must check the role first.
import "server-only";
import { STATUS, STEPS, zoneFor, type Address, type Order, type PrintSend, type Status } from "@/lib/shop";
import { UserError } from "../config";
import { orderUpdate } from "../mail/templates";
import { notify } from "./notify";
import { zones } from "./settings";
import { store } from "./store";
import { alertTeam } from "./team";

const change = (id: string, apply: (order: Order) => Order | null) => store().update<Order>("orders", id, (o) => (o ? apply(o) : null));

const open = (o: Order) => o.status !== "delivered" && o.status !== "cancelled";

export async function staffCancel(id: string, reason: string) {
  const order = await change(id, (o) => {
    if (!open(o)) return null;
    return { ...o, status: "cancelled", events: [...o.events, { status: "cancelled", at: new Date().toISOString() }], refundDue: o.status !== "pending_payment" || o.refundDue };
  });
  if (!order) throw new UserError("This order can’t be cancelled.", 409);
  const refund = order.refundDue ? " We’ll refund your payment." : "";
  await notify(order.ownerId, "Order cancelled", `Order ${order.id} was cancelled. ${reason}${refund}`, `/order/status?order=${order.id}`, order.email, async () => {
    const mail = orderUpdate(order);
    return { ...mail, blocks: [{ type: "text", text: reason }, ...mail.blocks] };
  });
  if (order.refundDue) await alertTeam("refund", order);
}

/** Undo a status set by mistake. The customer isn't told again. */
export async function stepBack(id: string) {
  let to: Status | null = null;
  const order = await change(id, (o) => {
    const at = STEPS.indexOf(o.status);
    if (at < 1) return null;
    to = STEPS[at - 1];
    return { ...o, status: to, events: o.events.filter((e) => e.status !== o.status) };
  });
  if (!order || !to) throw new UserError("There is no earlier step to go back to.", 409);
  return STATUS[to as Status].label;
}

/** The delivery fee stays as charged, so a dearer or cheaper place must be accepted knowingly. */
export async function staffAddress(id: string, address: Omit<Address, "id" | "label">, keepFee: boolean) {
  const zone = zoneFor(await zones(), address.state);
  if (!zone || zone.price === null) throw new UserError(`We don’t deliver to ${address.state} yet.`, 409);
  const saved = await change(id, (o) => {
    if (!open(o)) return null;
    if (zone.price !== o.delivery && !keepFee) throw new UserError(`Delivery there costs a different amount. Tick “Keep the fee already charged” to go ahead.`, 409);
    return { ...o, address: { ...o.address, ...address }, zone: zone.name };
  });
  if (!saved) throw new UserError("The address can’t be changed on this order.", 409);
}

export async function setShipping(id: string, courier: string, tracking: string) {
  const saved = await change(id, (o) => (o.status === "cancelled" ? null : { ...o, courier, tracking }));
  if (!saved) throw new UserError("That order can’t be updated.", 409);
  return saved;
}

export async function recordPrintSend(id: string, send: PrintSend) {
  const saved = await change(id, (o) => ({ ...o, printSends: [...(o.printSends ?? []), send] }));
  if (!saved) throw new UserError("Order not found.", 404);
}
