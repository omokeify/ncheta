"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { UserError } from "@/lib/server/config";
import { requireApiUser } from "@/lib/server/data";
import { createEvent, decide, removeEvent, setOpen } from "@/lib/server/events";
import { arrivedBy, createHandoff } from "@/lib/server/handoff";

const text = (form: FormData, name: string, max = 80) => String(form.get(name) ?? "").slice(0, max);

export async function newEvent(_: { error?: string }, form: FormData): Promise<{ error?: string }> {
  let code: string;
  try {
    const user = await requireApiUser();
    code = await createEvent(user.id, {
      name: text(form, "name"), date: text(form, "date", 10), city: text(form, "city"),
      guestsSee: form.get("guests") !== "add", approve: form.get("approve") === "on",
    });
  } catch (error) {
    if (error instanceof UserError) return { error: error.message };
    console.error("[ncheta]", error);
    return { error: "Something went wrong. Please try again." };
  }
  redirect(`/events/card?e=${code}`);
}

export async function decidePhoto(form: FormData) {
  const user = await requireApiUser();
  const state = text(form, "state") === "shown" ? "shown" : "hidden";
  await decide(user.id, text(form, "code"), text(form, "photo") || null, state);
  revalidatePath("/events/host");
}

export async function takingPhotos(form: FormData) {
  const user = await requireApiUser();
  await setOpen(user.id, text(form, "code"), text(form, "open") === "yes");
  revalidatePath("/events/host");
}

export async function deleteEvent(form: FormData) {
  const user = await requireApiUser();
  await removeEvent(user.id, text(form, "code"));
  redirect("/events");
}

/* ---------- Add from phone ---------- */

export async function phoneLink() {
  const user = await requireApiUser();
  const { code, expires } = await createHandoff(user.id);
  return { code, expires };
}

export async function phoneArrivals(code: string) {
  const user = await requireApiUser();
  return arrivedBy(user.id, String(code));
}
