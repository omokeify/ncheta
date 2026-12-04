"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireApiUser } from "@/lib/server/data";
import { removeMember, setMode, stopSharing } from "@/lib/server/shares";

const text = (form: FormData, name: string) => String(form.get(name) ?? "").slice(0, 80);

export async function chooseShareMode(code: string, mode: string) {
  const user = await requireApiUser();
  await setMode(user.id, String(code), mode === "view" ? "view" : "add");
  revalidatePath("/albums/invite");
}

export async function removeGuest(form: FormData) {
  const user = await requireApiUser();
  await removeMember(user.id, text(form, "code"), text(form, "member"));
  revalidatePath("/albums/invite");
}

export async function endSharing(form: FormData) {
  const user = await requireApiUser();
  await stopSharing(user.id, text(form, "code"));
  redirect(`/library/album?id=${encodeURIComponent(text(form, "album"))}`);
}
