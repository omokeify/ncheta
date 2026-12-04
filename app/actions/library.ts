"use server";

import { revalidatePath } from "next/cache";
import { UserError } from "@/lib/server/config";
import { data, requireApiUser } from "@/lib/server/data";
import { deletePhotos } from "@/lib/server/library";
import { orderedPhotoIds } from "@/lib/server/shop/orders";

export type Result = { error?: string; id?: string };

// Server actions can be called by anyone with any arguments, so check the shape as well as the user.
const ids = (value: unknown) => (Array.isArray(value) ? value.filter((v): v is string => typeof v === "string").slice(0, 500) : []);

async function run(work: (userId: string) => Promise<string | void>): Promise<Result> {
  try {
    const user = await requireApiUser();
    const id = await work(user.id);
    revalidatePath("/library", "layout");
    return { id: id || undefined };
  } catch (error) {
    if (error instanceof UserError) return { error: error.message };
    console.error("[ncheta]", error);
    return { error: "Something went wrong. Please try again." };
  }
}

export async function createAlbum(name: string, photoIds: string[] = []) {
  return run(async (userId) => {
    const clean = String(name).trim().slice(0, 80);
    if (!clean) throw new UserError("Give the album a name.");
    const id = await data().createAlbum(userId, clean);
    if (ids(photoIds).length) await data().addToAlbum(userId, id, ids(photoIds));
    return id;
  });
}

export async function addToAlbum(albumId: string, photoIds: string[]) {
  return run((userId) => data().addToAlbum(userId, String(albumId), ids(photoIds)));
}

export async function removeFromAlbum(albumId: string, photoIds: string[]) {
  return run((userId) => data().removeFromAlbum(userId, String(albumId), ids(photoIds)));
}

export async function deleteAlbum(albumId: string) {
  return run((userId) => data().deleteAlbum(userId, String(albumId)));
}

export async function removePhotos(photoIds: string[]) {
  return run(async (userId) => {
    const needed = await orderedPhotoIds(userId);
    if (ids(photoIds).some((id) => needed.has(id))) {
      throw new UserError("A photo here is in a book you’ve ordered, so we keep it for printing and reprints.");
    }
    await deletePhotos(userId, ids(photoIds));
  });
}
