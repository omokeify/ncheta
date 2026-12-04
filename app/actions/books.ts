"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Photo } from "@/components/studio/model";
import { saveBook, type BookSummary } from "@/lib/server/books";
import { UserError } from "@/lib/server/config";
import { currentUser, data, requireApiUser } from "@/lib/server/data";
import { ordersFor } from "@/lib/server/shop/orders";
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

/** Only a book with no order can go: its photos stay in the library. */
export async function deleteBook(id: string): Promise<{ error: string }> {
  try {
    const user = await requireApiUser();
    // Server actions can be called with anything.
    if (typeof id !== "string") throw new UserError("That book couldn’t be found.", 404);
    const orders = (await ordersFor(user.id)).filter((o) => o.bookId === id && o.status !== "cancelled");
    if (orders.some((o) => o.status === "pending_payment")) throw new UserError("This book has an order waiting for payment. Cancel that order first.", 409);
    if (orders.length) throw new UserError("This book has been ordered, so it can’t be deleted.", 409);
    await data().removeBook(user.id, id);
  } catch (error) {
    if (error instanceof UserError) return { error: error.message };
    console.error("[ncheta]", error);
    return { error: "The book couldn’t be deleted. Please try again." };
  }
  revalidatePath("/books");
  redirect("/books");
}

export async function myStudioPhotos(): Promise<Photo[]> {
  return studioPhotos((await requireApiUser()).id);
}
