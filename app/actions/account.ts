"use server";

import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { parseTarget } from "@/lib/library";
import { closeAccount } from "@/lib/server/account";
import { UserError } from "@/lib/server/config";
import { data, requireApiUser } from "@/lib/server/data";
import { readAddress } from "@/lib/server/shop/address-form";
import { clearCart } from "@/lib/server/shop/cart";
import { address, saveAddress } from "@/lib/server/shop/orders";
import { setPrefs } from "@/lib/server/shop/prefs";
import { store } from "@/lib/server/shop/store";
import { whatsappReady } from "@/lib/server/whatsapp";

export type AccountState = { error?: string; sentTo?: string; kind?: "phone" | "email"; devCode?: string };

const text = (form: FormData, name: string, max = 120) => String(form.get(name) ?? "").trim().slice(0, max);

function problem(error: unknown): AccountState {
  if (error instanceof UserError) return { error: error.message };
  console.error("[ncheta]", error);
  return { error: "Something went wrong. Please try again." };
}

/* ---------- Updates ---------- */

export async function setEmailUpdates(on: boolean) {
  const user = await requireApiUser();
  await setPrefs(user.id, { email: on === true });
  revalidatePath("/account");
}

/** `phone` is only needed when the account has no number of its own. */
export async function setWhatsAppUpdates(on: boolean, phone = ""): Promise<boolean> {
  const user = await requireApiUser();
  const number = user.phone ?? parseTarget("phone", String(phone).slice(0, 30))?.value ?? "";
  if (on === true && (!whatsappReady || !number)) return false;
  await setPrefs(user.id, { whatsapp: on === true, ...(number ? { whatsappPhone: number } : {}) });
  revalidatePath("/account");
  return on === true;
}

/* ---------- Saved addresses ---------- */

export async function keepAddress(_: AccountState, form: FormData): Promise<AccountState> {
  try {
    const user = await requireApiUser();
    const id = text(form, "id", 80);
    if (id && !(await address(user.id, id))) throw new UserError("That address no longer exists.", 404);
    await saveAddress(user.id, { ...readAddress(form), id: id || randomUUID() });
  } catch (error) {
    return problem(error);
  }
  revalidatePath("/account");
  redirect("/account/addresses");
}

/** Orders keep their own copy of the address, so this doesn't change any delivery. */
export async function removeAddress(form: FormData) {
  const user = await requireApiUser();
  const id = text(form, "id", 80);
  if (await address(user.id, id)) await store().remove("addresses", id);
  revalidatePath("/account");
  const order = text(form, "order", 20);
  redirect(order ? `/order/status?order=${encodeURIComponent(order)}` : "/account/addresses");
}

/* ---------- A second way to log in ---------- */

export async function addLogin(previous: AccountState, form: FormData): Promise<AccountState> {
  const kind = form.get("kind") === "email" ? "email" : "phone";
  const target = parseTarget(kind, text(form, "value", 254));
  if (!target) return { kind, error: kind === "email" ? "Enter a full email address." : "Enter your phone number, like 0803 123 4567." };
  const code = text(form, "code", 12).replace(/\D/g, "");
  try {
    const user = await requireApiUser();
    if (!form.get("step")) {
      await data().sendLinkCode(user.id, target);
      return { kind, sentTo: target.value, devCode: (await data().peekCode(target)) ?? undefined };
    }
    if (code.length !== 6 || !(await data().confirmLink(user.id, target, code))) {
      return { ...previous, error: "That code isn’t right, or it has expired." };
    }
  } catch (error) {
    return { ...previous, kind, ...problem(error) };
  }
  revalidatePath("/account");
  redirect("/account");
}

/* ---------- Leaving ---------- */

export async function deleteAccount(_: AccountState, form: FormData): Promise<AccountState> {
  if (text(form, "confirm", 12).toUpperCase() !== "DELETE") return { error: "Type DELETE to confirm." };
  try {
    const user = await requireApiUser();
    await closeAccount(user.id);
    await clearCart();
    // The account is gone either way; clearing the log-in cookie must not turn that into an error.
    await data().signOut().catch(() => {});
    (await cookies()).delete("ncheta_next");
  } catch (error) {
    return problem(error);
  }
  redirect("/");
}
