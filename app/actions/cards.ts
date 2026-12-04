"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { CardWords, Media } from "@/lib/cards";
import * as cards from "@/lib/server/cards";
import { UserError } from "@/lib/server/config";
import { requireApiUser, requireUser } from "@/lib/server/data";

export type CardResult = { error?: string };

// Server actions can be called by anyone with any arguments: lib/server/cards checks them.
async function run(work: (userId: string) => Promise<void>): Promise<CardResult> {
  try {
    await work((await requireApiUser()).id);
    revalidatePath("/cards", "layout");
    return {};
  } catch (error) {
    if (error instanceof UserError) return { error: error.message };
    console.error("[ncheta]", error);
    return { error: "Something went wrong. Please try again." };
  }
}

export async function startCard(form: FormData) {
  const user = await requireUser();
  let code: string;
  try {
    code = await cards.createCard(user.id, form.get("template"), user.name);
  } catch (error) {
    if (!(error instanceof UserError)) throw error;
    redirect(`/cards?problem=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/cards");
  redirect(`/cards/${code}`);
}

export async function saveCard(code: string, words: CardWords) {
  return run((userId) => cards.saveCard(userId, String(code), words));
}

export async function setCardOn(code: string, on: boolean) {
  return run((userId) => cards.setCardOn(userId, String(code), on === true));
}

export async function deleteCard(code: string): Promise<CardResult> {
  const result = await run((userId) => cards.deleteCard(userId, String(code)));
  if (result.error) return result;
  redirect("/cards");
}

export async function myCardLibrary(): Promise<Media[]> {
  return cards.cardLibrary((await requireApiUser()).id);
}
