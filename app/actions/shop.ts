"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { parseTarget } from "@/lib/library";
import { METHODS, parseBookCode, type CoverId, type Method, type SizeId } from "@/lib/shop";
import { UserError, localAllowed, supabaseConfig } from "@/lib/server/config";
import { requireApiUser } from "@/lib/server/data";
import { readAddress } from "@/lib/server/shop/address-form";
import { clearCart, readCart, writeCart } from "@/lib/server/shop/cart";
import { markAllRead } from "@/lib/server/shop/notify";
import { cleanCode } from "@/lib/server/shop/discounts";
import * as orders from "@/lib/server/shop/orders";
import { paymentsReady, startPayment, testPayments } from "@/lib/server/shop/paystack";

export type ShopState = { error?: string };

// Server actions can be called by anyone with any arguments, so every value is checked.
const text = (form: FormData, name: string, max = 120) => String(form.get(name) ?? "").trim().slice(0, max);

function problem(error: unknown): ShopState {
  if (error instanceof UserError) return { error: error.message };
  console.error("[ncheta]", error);
  return { error: "Something went wrong. Please try again." };
}

async function siteUrl() {
  if (process.env.NCHETA_SITE_URL) return process.env.NCHETA_SITE_URL.replace(/\/$/, "");
  const list = await headers();
  const host = list.get("x-forwarded-host") ?? list.get("host");
  return `${list.get("x-forwarded-proto") ?? "http"}://${host}`;
}

/* ---------- Checkout ---------- */

export async function chooseBook(_: ShopState, form: FormData): Promise<ShopState> {
  try {
    const user = await requireApiUser();
    const version = text(form, "version");
    const choice = {
      bookId: text(form, "bookId", 80), version: version ? Number(version) : undefined,
      size: text(form, "size") as SizeId, cover: text(form, "cover") as CoverId, copies: Number(text(form, "copies")),
    };
    await orders.quote(user.id, choice);
    const before = await readCart();
    await writeCart({ ...choice, addressId: before?.addressId, code: before?.code });
  } catch (error) {
    return problem(error);
  }
  redirect("/order/delivery");
}

export async function chooseAddress(_: ShopState, form: FormData): Promise<ShopState> {
  try {
    const user = await requireApiUser();
    const cart = await readCart();
    if (!cart) throw new UserError("Your order has expired. Start again from your book.");
    const chosen = text(form, "addressId", 80);
    let addressId = chosen;
    if (!chosen || chosen === "new") {
      const address = readAddress(form);
      await orders.quote(user.id, cart);
      addressId = (await orders.saveAddress(user.id, address)).id;
    }
    await orders.quote(user.id, cart, addressId);
    await writeCart({ ...cart, addressId });
  } catch (error) {
    return problem(error);
  }
  redirect("/order/review");
}

export async function placeOrder(_: ShopState, form: FormData): Promise<ShopState> {
  let next: string;
  try {
    const user = await requireApiUser();
    const cart = await readCart();
    if (!cart?.addressId) throw new UserError("Your order has expired. Start again from your book.");
    const method = text(form, "method") as Method;
    if (!(method in METHODS)) throw new UserError("Choose how to pay.");
    const email = user.email ?? parseTarget("email", text(form, "email"))?.value;
    if (!email) throw new UserError("Enter an email address for your receipt.");
    if (!paymentsReady) throw new UserError("Payments aren’t open yet.", 503);
    const order = await orders.createOrder(user, cart, cart.addressId, method, email, cleanCode(text(form, "code", 40)) || undefined);
    await clearCart();
    // The order is saved now. If the payment service can't be reached, they can try again from its page.
    next = await startPayment(order, await siteUrl()).catch((error) => {
      console.error("[ncheta]", error);
      return `/order/failed?order=${order.id}`;
    });
  } catch (error) {
    return problem(error);
  }
  redirect(next);
}

/** Adds or removes a discount code on the review page. */
export async function applyCode(_: ShopState, form: FormData): Promise<ShopState> {
  try {
    const user = await requireApiUser();
    const cart = await readCart();
    if (!cart?.addressId) throw new UserError("Your order has expired. Start again from your book.");
    const code = cleanCode(text(form, "code", 40));
    if (code) await orders.quote(user.id, cart, cart.addressId, code);
    await writeCart({ ...cart, code: code || undefined });
  } catch (error) {
    return problem(error);
  }
  revalidatePath("/order/review");
  return {};
}

export async function payAgain(_: ShopState, form: FormData): Promise<ShopState> {
  let next: string;
  try {
    const user = await requireApiUser();
    const id = text(form, "order", 20);
    const method = text(form, "method") as Method;
    if (method in METHODS) await orders.setPaymentMethod(user.id, id, method);
    const order = await orders.orderFor(user.id, id);
    if (!order || order.status !== "pending_payment") throw new UserError("There is nothing to pay on this order.");
    next = await startPayment(order, await siteUrl());
  } catch (error) {
    return problem(error);
  }
  redirect(next);
}

/** The stand-in payment page, for development only. */
export async function testPay(form: FormData) {
  const user = await requireApiUser();
  const order = await orders.orderFor(user.id, text(form, "order", 20));
  if (!testPayments || !localAllowed || supabaseConfig || !order) redirect("/orders");
  if (form.get("result") !== "success") redirect(`/order/failed?order=${order.id}`);
  await orders.markPaid(order.id, order.paymentRef);
  redirect(`/order/confirmed?order=${order.id}`);
}

/* ---------- After ordering ---------- */

export async function cancelOrder(_: ShopState, form: FormData): Promise<ShopState> {
  const id = text(form, "order", 20);
  try {
    await orders.cancelOrder((await requireApiUser()).id, id);
  } catch (error) {
    return problem(error);
  }
  revalidatePath("/orders");
  redirect(`/order/status?order=${encodeURIComponent(id)}`);
}

export async function editAddress(_: ShopState, form: FormData): Promise<ShopState> {
  const id = text(form, "order", 20);
  try {
    const user = await requireApiUser();
    const current = await orders.orderFor(user.id, id);
    if (!current) throw new UserError("Order not found.", 404);
    await orders.changeAddress(user.id, id, { ...readAddress(form), id: current.address.id, label: current.address.label });
  } catch (error) {
    return problem(error);
  }
  redirect(`/order/status?order=${encodeURIComponent(id)}`);
}

/* ---------- Books and notifications ---------- */

export async function setBookOpen(code: string, open: boolean) {
  const user = await requireApiUser();
  const clean = parseBookCode(String(code));
  if (clean) await orders.setOpen(user.id, clean, open === true);
  revalidatePath("/books", "layout");
}

export async function findBook(_: ShopState, form: FormData): Promise<ShopState> {
  const code = parseBookCode(text(form, "code", 300));
  if (!code) return { error: "Book IDs look like NC-7K2M-Q9XD. Check yours and try again." };
  redirect(`/book?code=${code}`);
}

export async function readAll() {
  await markAllRead((await requireApiUser()).id);
  revalidatePath("/notifications");
}
