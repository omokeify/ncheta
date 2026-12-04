"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { parseTarget, type Target } from "@/lib/library";
import { UserError } from "@/lib/server/config";
import { data, requireApiUser, type Channel } from "@/lib/server/data";
import { takeNext } from "@/lib/server/next-page";
import { PENDING, pendingSignIn } from "@/lib/server/pending";
import { setOptOut } from "@/lib/server/shop/optouts";
import type { Customer } from "@/lib/server/shop/reports";
import { store } from "@/lib/server/shop/store";

export type FormState = { error?: string; sent?: boolean };

const message = (error: unknown) => {
  if (error instanceof UserError) return error.message;
  console.error("[ncheta]", error);
  return "Something went wrong. Please try again.";
};

async function send(target: Target, channel: Channel) {
  await data().sendCode(target, channel);
  (await cookies()).set(PENDING, JSON.stringify({ target, channel }), { httpOnly: true, sameSite: "lax", path: "/", maxAge: 900 });
}

export async function startSignIn(_: FormState, form: FormData): Promise<FormState> {
  const kind = form.get("kind") === "email" ? "email" : "phone";
  const target = parseTarget(kind, String(form.get("value") ?? ""));
  if (!target) return { error: kind === "email" ? "Enter a full email address." : "Enter your phone number, like 0803 123 4567 or +44 7700 900123." };
  try {
    await send(target, kind === "email" ? "email" : "whatsapp");
  } catch (error) {
    return { error: message(error) };
  }
  redirect("/signin/code");
}

export async function resendCode(channel: Channel): Promise<FormState> {
  const pending = await pendingSignIn();
  if (!pending) redirect("/signin");
  try {
    await send(pending.target, pending.target.kind === "email" ? "email" : channel === "sms" ? "sms" : "whatsapp");
  } catch (error) {
    return { error: message(error) };
  }
  return { sent: true };
}

export async function verifyCode(_: FormState, form: FormData): Promise<FormState> {
  const pending = await pendingSignIn();
  if (!pending) redirect("/signin");
  const code = String(form.get("code") ?? "").replace(/\D/g, "");
  if (code.length !== 6) return { error: "Enter all 6 digits." };
  let next: string;
  try {
    const user = await data().verifyCode(pending.target, code);
    if (!user) return { error: "That code isn’t right, or it has expired." };
    (await cookies()).delete(PENDING);
    // New people give their name first; `saveName` then sends them on.
    next = user.name ? ((await takeNext()) ?? "/library") : "/welcome";
  } catch (error) {
    return { error: message(error) };
  }
  redirect(next);
}

export async function saveName(_: FormState, form: FormData): Promise<FormState> {
  const name = String(form.get("name") ?? "").trim().slice(0, 60);
  if (!name) return { error: "Tell us your first name." };
  try {
    const user = await requireApiUser();
    await data().updateProfile(user.id, { name, marketingConsent: form.get("marketing") === "on" });
  } catch (error) {
    return { error: message(error) };
  }
  redirect((await takeNext()) ?? "/library");
}

export async function setMarketingConsent(on: boolean) {
  const user = await requireApiUser();
  await data().updateProfile(user.id, { marketingConsent: on === true });
  // The team's lists keep their own copy, and an earlier "stop" must follow the new choice.
  await store().update<Customer>("customers", user.id, (c) => c && { ...c, marketingConsent: on === true });
  if (user.email) await setOptOut(user.email, on !== true);
}

export async function signOut() {
  await data().signOut();
  redirect("/signin");
}
