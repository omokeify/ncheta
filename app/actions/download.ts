"use server";

import { headers } from "next/headers";
import { parseTarget } from "@/lib/library";
import { UserError } from "@/lib/server/config";
import { currentUser } from "@/lib/server/data";
import { startDownloadPayment } from "@/lib/server/download";

export type DownloadStart = { url: string; reference: string } | { error: string; needsEmail?: boolean };

export async function startDownload(bookId: unknown, receipt?: unknown): Promise<DownloadStart> {
  try {
    const user = await currentUser();
    if (!user) return { error: "You’ve been logged out." };
    if (typeof bookId !== "string") return { error: "That book couldn’t be found." };
    // Paystack sends its receipt by email, which not every account has.
    const email = user.email ?? parseTarget("email", String(receipt ?? ""))?.value;
    if (!email) return { error: "Enter an email address for your receipt.", needsEmail: true };
    const list = await headers();
    const site = process.env.NCHETA_SITE_URL?.replace(/\/$/, "") ?? `${list.get("x-forwarded-proto") ?? "http"}://${list.get("host")}`;
    return await startDownloadPayment(user.id, email, bookId, site);
  } catch (error) {
    if (error instanceof UserError) return { error: error.message };
    console.error("[ncheta] download:", error);
    return { error: "Something went wrong. You haven’t been charged." };
  }
}
