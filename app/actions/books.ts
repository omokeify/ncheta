"use server";

import type { Photo } from "@/components/studio/model";
import { saveBook, type BookSummary } from "@/lib/server/books";
import { UserError } from "@/lib/server/config";
import { currentUser, requireApiUser } from "@/lib/server/data";
import { studioPhotos } from "@/lib/server/studio";

export type SaveResult = { saved: BookSummary } | { error: string; signedOut?: boolean };

export async function saveStudioBook(id: string | null, book: unknown): Promise<SaveResult> {
  try {
    const user = await currentUser();
    if (!user) return { error: "You’ve been logged out.", signedOut: true };
    return { saved: await saveBook(user.id, typeof id === "string" ? id : null, book) };
  } catch (error) {
    if (error instanceof UserError) return { error: error.message };
    console.error("[ncheta]", error);
    return { error: "Something went wrong. Your changes are not saved yet." };
  }
}

export async function myStudioPhotos(): Promise<Photo[]> {
  return studioPhotos((await requireApiUser()).id);
}
