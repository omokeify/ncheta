"use server";

// The rest of the team console's actions. Each one checks the role itself, then records who did it.
import { revalidatePath } from "next/cache";
import type { AdminState } from "@/app/actions/admin";
import { parseTarget } from "@/lib/library";
import { STATES, naira } from "@/lib/shop";
import { UserError } from "@/lib/server/config";
import { emailReady, sendEmail } from "@/lib/server/email";
import { log } from "@/lib/server/shop/activity";
import { LINK_KINDS, type LinkKind } from "@/lib/server/shop/blocked";
import { moderate } from "@/lib/server/shop/content";
import { cleanCode, saveDiscount, setDiscountOn } from "@/lib/server/shop/discounts";
import { anyOrder } from "@/lib/server/shop/orders";
import { refundPayment } from "@/lib/server/shop/paystack";
import { jobSheet, printer, savePrinter } from "@/lib/server/shop/printer";
import { saveZones, zones } from "@/lib/server/shop/settings";
import { recordPrintSend, setShipping, staffAddress, staffCancel, stepBack } from "@/lib/server/shop/staff-orders";
import { requireStaffFor } from "@/lib/server/shop/staff";

const text = (form: FormData, name: string, max = 200) => String(form.get(name) ?? "").trim().slice(0, max);

async function run(work: () => Promise<string>): Promise<AdminState> {
  try {
    const ok = await work();
    revalidatePath("/admin", "layout");
    return { ok };
  } catch (error) {
    if (error instanceof UserError) return { error: error.message };
    console.error("[ncheta]", error);
    return { error: "Something went wrong. Please try again." };
  }
}

const orderHref = (id: string) => `/admin/orders/detail?order=${id}`;

/* ---------- Orders ---------- */

export async function cancelByStaff(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("orders.update");
    const id = text(form, "order", 20);
    const reason = text(form, "reason", 200);
    if (!reason) throw new UserError("Say why, so the customer knows.");
    await staffCancel(id, reason);
    await log(staff.name, `Cancelled order ${id}: ${reason}`, orderHref(id));
    return "Cancelled. The customer has been told.";
  });
}

export async function undoStatus(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("orders.update");
    const id = text(form, "order", 20);
    const label = await stepBack(id);
    await log(staff.name, `Moved order ${id} back to “${label}”`, orderHref(id));
    return `Back to “${label}”. The customer wasn’t told.`;
  });
}

export async function fixAddress(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("orders.update");
    const id = text(form, "order", 20);
    const address = { name: text(form, "name", 80), phone: text(form, "phone", 30), line: text(form, "line", 200), city: text(form, "city", 80), state: text(form, "state", 40) };
    if (!address.name || !address.phone || !address.line || !address.city || !STATES.includes(address.state)) throw new UserError("Fill in every part of the address.");
    await staffAddress(id, address, form.get("keepFee") === "on");
    await log(staff.name, `Changed the delivery address on order ${id}`, orderHref(id));
    return "Address saved.";
  });
}

export async function saveShipping(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("orders.update");
    const id = text(form, "order", 20);
    const courier = text(form, "courier", 60);
    const tracking = text(form, "tracking", 60);
    await setShipping(id, courier, tracking);
    await log(staff.name, `Set courier on order ${id}: ${[courier, tracking].filter(Boolean).join(" ") || "cleared"}`, orderHref(id));
    return "Courier details saved. The customer sees them on their order.";
  });
}

export async function refundNow(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("orders.update");
    const order = await refundPayment(text(form, "order", 20));
    await log(staff.name, `Refunded ${naira(order.total)} for order ${order.id} through Paystack`, orderHref(order.id));
    return "Paystack has accepted the refund. It can take some days to reach their bank.";
  });
}

export async function sendToPrinter(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("orders.update");
    const order = await anyOrder(text(form, "order", 20));
    if (!order) throw new UserError("Order not found.", 404);
    if (order.status === "pending_payment" || order.status === "cancelled") throw new UserError("Only paid orders can be printed.");
    const reason = text(form, "reason", 200);
    if (order.printSends?.length && !reason) throw new UserError("It has been sent before. Say why it’s going again.");
    const byHand = form.get("how") === "hand";
    let how = "Recorded as sent by hand";
    if (!byHand) {
      const to = await printer();
      if (!to) throw new UserError("Add the printer’s email first, at the bottom of the Orders page.");
      if (!(await sendEmail(to.email, jobSheet(order, order.printSends?.length ? reason : "")))) throw new UserError("The email couldn’t be sent.", 502);
      how = `Job sheet emailed to ${to.email}`;
    }
    await recordPrintSend(order.id, { at: new Date().toISOString(), by: staff.name, how, reason });
    await log(staff.name, `Sent order ${order.id} to print. ${how}${reason ? `: ${reason}` : ""}`, orderHref(order.id));
    return byHand ? "Recorded." : `${how}. Send the print files too: they aren’t attached.`;
  });
}

export async function setPrinter(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("pricing");
    const email = parseTarget("email", text(form, "email"))?.value;
    if (!email) throw new UserError("Enter the printer’s email address.");
    await savePrinter({ name: text(form, "name", 60), email });
    await log(staff.name, `Set the printer’s email to ${email}`);
    return emailReady ? "Saved." : "Saved. Email isn’t set up here, so job sheets can’t be sent yet.";
  });
}

/* ---------- Discount codes ---------- */

export async function addDiscount(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("pricing");
    const code = cleanCode(text(form, "code", 40));
    const kind = text(form, "kind", 10) === "amount" ? "amount" : "percent";
    const value = Number(text(form, "value", 12).replace(/[₦,%\s]/g, ""));
    const until = text(form, "until", 10);
    const maxUses = Number(text(form, "maxUses", 8) || 0);
    if (code.length < 3) throw new UserError("A code needs at least 3 letters or numbers.");
    if (!Number.isSafeInteger(value) || value < 1 || value > (kind === "percent" ? 100 : 10_000_000)) {
      throw new UserError(kind === "percent" ? "Enter a percentage from 1 to 100." : "Enter a whole number of naira.");
    }
    if (until && !/^\d{4}-\d{2}-\d{2}$/.test(until)) throw new UserError("Choose the last day again.");
    if (!Number.isSafeInteger(maxUses) || maxUses < 0) throw new UserError("Enter how many times it can be used, or leave it empty.");
    await saveDiscount({ code, kind, value, until, maxUses, oncePerPerson: form.get("once") === "on" });
    await log(staff.name, `Created discount code ${code}`, "/admin/discounts");
    return `${code} is ready to use.`;
  });
}

export async function switchDiscount(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("pricing");
    const code = cleanCode(text(form, "code", 40));
    const on = form.get("on") === "yes";
    await setDiscountOn(code, on);
    await log(staff.name, `Turned discount code ${code} ${on ? "on" : "off"}`, "/admin/discounts");
    return `${code} is ${on ? "on" : "off"}.`;
  });
}

/* ---------- Delivery zones ---------- */

export async function removeZone(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("pricing");
    const current = await zones();
    const gone = current.find((z) => z.id === text(form, "zone", 60));
    if (!gone) throw new UserError("That zone doesn’t exist.", 404);
    if (!gone.states.length) throw new UserError("The zone for every other state can’t be deleted. Leave its price empty instead.");
    await saveZones(current.filter((z) => z.id !== gone.id), staff.name);
    await log(staff.name, `Deleted delivery zone “${gone.name}”`, "/admin/zones");
    return `${gone.name} deleted. Its states now use the zone for every other state.`;
  });
}

/* ---------- Shared links ---------- */

export async function moderateLink(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("orders.update");
    const kind = text(form, "kind", 10) as LinkKind;
    const down = form.get("down") === "yes";
    const reason = text(form, "reason", 200);
    if (!Object.hasOwn(LINK_KINDS, kind)) throw new UserError("That link doesn’t exist.", 404);
    if (down && !reason) throw new UserError("Give a reason. The owner is told it.");
    const title = await moderate(kind, text(form, "code", 40), down, staff.name, reason);
    await log(staff.name, `${down ? "Took down" : "Restored"} ${LINK_KINDS[kind].toLowerCase()} “${title}”${reason ? `: ${reason}` : ""}`, "/admin/shared");
    return down ? "Taken down. The owner has been told." : "Restored.";
  });
}
