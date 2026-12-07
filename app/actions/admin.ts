"use server";

// Team console actions. Each one checks the staff member's role itself: pages being hidden is not enough.
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { parseTarget } from "@/lib/library";
import { BANDS, COVERS, ROLES, SIZES, STATES, STATUS, priceKey, type CoverId, type Prices, type Role, type SizeId, type Status, type Zone } from "@/lib/shop";
import { TEMPLATES, type TemplateId } from "@/components/studio/model";
import { UserError, supabaseConfig } from "@/lib/server/config";
import { data } from "@/lib/server/data";
import { sendEmail } from "@/lib/server/email";
import { staffInvite } from "@/lib/server/mail/templates";
import { log } from "@/lib/server/shop/activity";
import { notify } from "@/lib/server/shop/notify";
import { advance, anyOrder, clearRefund } from "@/lib/server/shop/orders";
import { addNote } from "@/lib/server/shop/notes";
import { hiddenTemplates, saveZones, savePrices, setTemplate, zones } from "@/lib/server/shop/settings";
import { cleanTemplate, listTeamTemplates, removeTeamTemplate, saveTeamTemplate, switchTeamTemplate } from "@/lib/server/shop/templates";
import { changeStaff, inviteStaff, recordLogin, requireStaffFor, staffFor } from "@/lib/server/shop/staff";

export type AdminState = { error?: string; ok?: string; email?: string; devCode?: string };

const text = (form: FormData, name: string, max = 200) => String(form.get(name) ?? "").trim().slice(0, max);

function problem(error: unknown): AdminState {
  if (error instanceof UserError) return { error: error.message };
  console.error("[ncheta]", error);
  return { error: "Something went wrong. Please try again." };
}

async function run(work: () => Promise<string>): Promise<AdminState> {
  try {
    const ok = await work();
    revalidatePath("/admin", "layout");
    return { ok };
  } catch (error) {
    return problem(error);
  }
}

/* ---------- Log in ---------- */

export async function staffLogin(previous: AdminState, form: FormData): Promise<AdminState> {
  const target = parseTarget("email", text(form, "email"));
  if (!target) return { error: "Enter your work email address." };
  const code = text(form, "code", 12).replace(/\D/g, "");
  try {
    const staff = await staffFor(target.value);
    // Same answer, just as fast, whether or not the address is on the list, so it can't be used to find staff.
    if (!form.get("step")) {
      const send = async () => {
        if (!staff) return;
        try {
          await data().sendCode(target, "email", "staff");
        } catch (error) {
          // Only a staff address can fail here (asked again too soon, say), so it is logged and not shown.
          console.error("[ncheta] staff code not sent:", error instanceof Error ? error.message : error);
        }
      };
      // Sent once the answer has gone. On this computer the code is shown on screen, so it must exist first.
      if (supabaseConfig) after(send);
      else await send();
      return { email: target.value, devCode: (await data().peekCode(target)) ?? undefined };
    }
    // Checking a code takes longer for staff, so a refusal is never quicker than this.
    const atLeast = new Promise((done) => setTimeout(done, 1500));
    const user = staff && code.length === 6 ? await data().verifyCode(target, code) : null;
    if (!user) {
      await atLeast;
      // A staff check may change cookies, which redraws the page and takes longer. Change one every time, to match.
      (await cookies()).delete("ncheta_try");
      return { ...previous, email: target.value, error: "That code isn’t right, or it has expired." };
    }
    await recordLogin(staff!);
  } catch (error) {
    return { ...previous, ...problem(error) };
  }
  redirect("/admin");
}

export async function staffSignOut() {
  await data().signOut();
  redirect("/admin/login");
}

/* ---------- Orders ---------- */

export async function advanceOrder(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("orders.update");
    const to = text(form, "to") as Status;
    const id = text(form, "order", 20);
    await advance(id, to);
    await log(staff.name, `Marked order ${id} as “${STATUS[to].label}”`, `/admin/orders/detail?order=${id}`);
    return `Marked as ${STATUS[to].label.toLowerCase()}. The customer has been notified.`;
  });
}

export async function messageCustomer(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("orders.update");
    const order = await anyOrder(text(form, "order", 20));
    const message = text(form, "message", 300);
    if (!order) throw new UserError("Order not found.", 404);
    if (!message) throw new UserError("Write the message first.");
    await notify(order.ownerId, `About order ${order.id}`, message, `/order/status?order=${order.id}`, order.email);
    await log(staff.name, `Messaged the customer on order ${order.id}`, `/admin/orders/detail?order=${order.id}`);
    return "Sent. It’s in their notifications, and copied to email or WhatsApp if they have those on.";
  });
}

export async function markRefunded(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("orders.update");
    const id = text(form, "order", 20);
    await clearRefund(id);
    await log(staff.name, `Marked order ${id} as refunded by hand`, `/admin/orders/detail?order=${id}`);
    return "Recorded as refunded.";
  });
}

/** Only the team sees these. */
export async function noteOrder(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("orders.view");
    const order = await anyOrder(text(form, "order", 20));
    const note = text(form, "note", 500);
    if (!order) throw new UserError("Order not found.", 404);
    if (!note) throw new UserError("Write the note first.");
    await addNote(order.id, staff.name, note);
    return "Note added.";
  });
}

/* ---------- Templates ---------- */

export async function switchTemplate(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("pricing");
    const id = text(form, "template", 40) as TemplateId;
    const on = form.get("on") === "yes";
    if (id.startsWith("team-")) {
      const made = await switchTeamTemplate(id, on);
      await log(staff.name, `Turned template “${made.template.name}” ${on ? "on" : "off"}`, "/admin/templates");
      return `${made.template.name} is ${on ? "on" : "off"}.`;
    }
    if (!Object.hasOwn(TEMPLATES, id)) throw new UserError("That template doesn’t exist.", 404);
    const off = new Set(await hiddenTemplates());
    const madeOn = (await listTeamTemplates()).some((t) => t.on);
    if (!on && !madeOn && Object.keys(TEMPLATES).every((other) => other === id || off.has(other))) throw new UserError("Keep at least one template on.");
    await setTemplate(id, TEMPLATES[id].name, on, staff.name);
    await log(staff.name, `Turned template “${TEMPLATES[id].name}” ${on ? "on" : "off"}`, "/admin/templates");
    return `${TEMPLATES[id].name} is ${on ? "on" : "off"}.`;
  });
}

/** Saves a template made in the console. It stays off until the team switches it on. */
export async function saveTemplate(_: AdminState, form: FormData): Promise<AdminState> {
  try {
    const staff = await requireStaffFor("pricing");
    let input: unknown;
    try {
      input = JSON.parse(String(form.get("json") ?? ""));
    } catch {
      throw new UserError("That template couldn’t be read.");
    }
    const template = cleanTemplate(input);
    const asked = text(form, "id", 20);
    await saveTeamTemplate(asked || null, template, staff.name);
    await log(staff.name, `${asked ? "Changed" : "Made"} template “${template.name}”`, "/admin/templates");
    revalidatePath("/admin", "layout");
  } catch (error) {
    return problem(error);
  }
  redirect("/admin/templates");
}

export async function deleteTemplate(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("pricing");
    const id = text(form, "template", 20);
    const found = (await listTeamTemplates()).find((t) => t.id === id);
    if (!found) throw new UserError("That template doesn’t exist.", 404);
    await removeTeamTemplate(id);
    await log(staff.name, `Deleted template “${found.template.name}”`, "/admin/templates");
    return `${found.template.name} deleted. Books already made from it keep their look.`;
  });
}

/* ---------- Prices and zones ---------- */

function amount(value: string, what: string) {
  const clean = value.replace(/[₦,\s]/g, "");
  if (!clean) return null;
  const n = Number(clean);
  if (!Number.isSafeInteger(n) || n < 0 || n > 10_000_000) throw new UserError(`${what}: enter a whole number of naira.`);
  return n;
}

export async function updatePrices(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("pricing");
    const values: Prices = {};
    for (const size of Object.keys(SIZES) as SizeId[]) {
      for (const cover of Object.keys(COVERS) as CoverId[]) {
        BANDS.forEach((band, i) => {
          const key = priceKey(size, cover, i);
          const n = amount(text(form, key), `${SIZES[size]}, ${COVERS[cover]}, ${band.label}`);
          if (n) values[key] = n;
        });
      }
    }
    await savePrices(values, staff.name);
    await log(staff.name, "Saved prices", "/admin/pricing");
    return "Prices saved. They apply to new orders only.";
  });
}

export async function updateZones(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("pricing");
    const next: Zone[] = (await zones()).map((z) => ({ ...z, price: amount(text(form, `price.${z.id}`), z.name), days: text(form, `days.${z.id}`, 60) }));
    await saveZones(next, staff.name);
    await log(staff.name, "Saved delivery zones", "/admin/zones");
    return "Delivery zones saved.";
  });
}

export async function addZone(_: AdminState, form: FormData) {
  return run(async () => {
    const staff = await requireStaffFor("pricing");
    const name = text(form, "name", 60);
    const states = form.getAll("states").map(String).filter((s) => STATES.includes(s));
    if (!name) throw new UserError("Name the zone.");
    if (!states.length) throw new UserError("Choose at least one state.");
    // A state belongs to one zone only, and the catch-all zone (no states listed) stays last.
    const current = await zones();
    const named = current.filter((z) => z.states.length).map((z) => ({ ...z, states: z.states.filter((s) => !states.includes(s)) })).filter((z) => z.states.length);
    const added: Zone = { id: `z-${Date.now().toString(36)}`, name, states, price: amount(text(form, "price"), name), days: text(form, "days", 60) };
    await saveZones([...named, added, ...current.filter((z) => !z.states.length)], staff.name);
    await log(staff.name, `Added delivery zone “${name}”`, "/admin/zones");
    return `${name} added.`;
  });
}

/* ---------- Staff ---------- */

export async function invite(_: AdminState, form: FormData) {
  return run(async () => {
    const by = await requireStaffFor("staff");
    const target = parseTarget("email", text(form, "email"));
    const name = text(form, "name", 60);
    const role = text(form, "role") as Role;
    if (!name || !target) throw new UserError("Enter a name and a work email.");
    if (!(role in ROLES)) throw new UserError("Choose a role.");
    if (target.value === by.email) throw new UserError("Ask another owner to change your own access.");
    await inviteStaff(target.value, name, role);
    await log(by.name, `Added ${name} (${target.value}) as ${ROLES[role]}`, "/admin/staff");
    const sent = await sendEmail(target.value, staffInvite(by.name, ROLES[role]));
    return `${name} can now log in with ${target.value}. ${sent ? "We emailed them." : "The invitation email couldn’t be sent, so tell them."}`;
  });
}

export async function updateStaff(_: AdminState, form: FormData) {
  return run(async () => {
    const by = await requireStaffFor("staff");
    const role = text(form, "role") as Role;
    const toggle = form.get("active");
    const email = text(form, "email").toLowerCase();
    await changeStaff(by, email, toggle === null ? (role in ROLES ? { role } : {}) : { active: toggle === "yes" });
    const what = toggle === null ? `Changed the role of ${email} to ${ROLES[role] ?? "—"}` : `${toggle === "yes" ? "Reactivated" : "Deactivated"} ${email}`;
    await log(by.name, what, "/admin/staff");
    return "Saved.";
  });
}
