import "server-only";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { UserError, localAllowed, supabaseConfig } from "../config";
import { PAGE_HEADER, allowedNext } from "../next-page";
import { localData } from "./local";
import { supabaseData } from "./supabase";
import type { Data } from "./types";

export type { BookContent, BookRecord, Channel, Data, PhotoRecord } from "./types";

export function data(): Data {
  if (supabaseConfig) return supabaseData;
  if (localAllowed) return localData;
  throw new UserError("Log in isn’t set up on this site yet.", 503);
}

/** The signed-in person, looked up once per request. */
export const currentUser = cache(async () => {
  // Read first, so pages that depend on who is signed in are never built ahead of time.
  await cookies();
  return supabaseConfig || localAllowed ? data().currentUser() : null;
});

/** For pages: send anyone who isn't signed in to log in, then back to the page they asked for. */
export async function requireUser() {
  const user = await currentUser();
  if (!user) {
    const asked = allowedNext((await headers()).get(PAGE_HEADER));
    redirect(asked ? `/auth/return?to=${encodeURIComponent(asked)}` : "/signin");
  }
  return user;
}

/** For API routes and actions: fail instead of redirecting. */
export async function requireApiUser() {
  const user = await currentUser();
  if (!user) throw new UserError("Please log in again.", 401);
  return user;
}
