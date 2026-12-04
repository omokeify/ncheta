// The order being put together, kept in a cookie between the three checkout steps.
// Nothing here is trusted: prices are worked out again from it on every step.
import "server-only";
import { cookies } from "next/headers";
import { COVERS, MAX_COPIES, SIZES } from "@/lib/shop";
import type { Choice } from "./orders";

const CART = "ncheta_cart";

export type Cart = Choice & { addressId?: string; code?: string };

export async function readCart(): Promise<Cart | null> {
  try {
    const v = JSON.parse((await cookies()).get(CART)?.value ?? "null");
    if (typeof v.bookId !== "string" || !(v.size in SIZES) || !(v.cover in COVERS)) return null;
    if (!Number.isInteger(v.copies) || v.copies < 1 || v.copies > MAX_COPIES) return null;
    return {
      bookId: v.bookId, size: v.size, cover: v.cover, copies: v.copies,
      version: Number.isInteger(v.version) ? v.version : undefined,
      addressId: typeof v.addressId === "string" ? v.addressId : undefined,
      code: typeof v.code === "string" ? v.code.slice(0, 20) : undefined,
    };
  } catch {
    return null;
  }
}

export async function writeCart(cart: Cart) {
  (await cookies()).set(CART, JSON.stringify(cart), { httpOnly: true, sameSite: "lax", path: "/", maxAge: 7 * 86400, secure: process.env.NODE_ENV === "production" });
}

export async function clearCart() {
  (await cookies()).delete(CART);
}
