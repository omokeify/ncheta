// Which number or address a code was just sent to, kept between the two log-in screens.
import "server-only";
import { cookies } from "next/headers";
import { parseTarget, type Target } from "@/lib/library";
import type { Channel } from "./data";

export const PENDING = "ncheta_pending";

export async function pendingSignIn(): Promise<{ target: Target; channel: Channel } | null> {
  try {
    const value = JSON.parse((await cookies()).get(PENDING)?.value ?? "null");
    const target = parseTarget(value.target.kind, value.target.value);
    return target ? { target, channel: value.channel } : null;
  } catch {
    return null;
  }
}
