// Taking money. An order is only marked paid after Paystack itself confirms the amount.
import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { Order } from "@/lib/shop";
import { UserError, localAllowed, supabaseConfig } from "../config";
import { anyOrder, markPaid, rememberFailure, rememberReference } from "./orders";

const secret = process.env.PAYSTACK_SECRET_KEY || null;

/** A stand-in payment page, only while everything is local on a development computer. */
export const testPayments = !secret && !supabaseConfig && localAllowed;
export const paymentsReady = !!secret || testPayments;

const newReference = (orderId: string) => `${orderId}.${randomBytes(4).toString("hex")}`;
const orderOf = (reference: string) => reference.split(".")[0];

async function paystack(path: string, body?: unknown) {
  const response = await fetch(`https://api.paystack.co${path}`, {
    method: body ? "POST" : "GET",
    headers: { authorization: `Bearer ${secret}`, "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const json = await response.json().catch(() => null);
  if (!response.ok || !json?.status) {
    console.error("[ncheta] Paystack", path, response.status, json?.message);
    throw new UserError("We couldn’t reach the payment service. You haven’t been charged. Try again.", 502);
  }
  return json.data;
}

/** Where to send the customer to pay. */
export async function startPayment(order: Order, siteUrl: string) {
  if (!paymentsReady) throw new UserError("Payments aren’t open yet.", 503);
  const reference = newReference(order.id);
  await rememberReference(order.id, reference);
  if (testPayments) return `/order/pay?order=${order.id}`;
  const data = await paystack("/transaction/initialize", {
    email: order.email,
    amount: order.total * 100,
    currency: "NGN",
    reference,
    channels: [order.method],
    callback_url: `${siteUrl}/order/confirmed?order=${order.id}`,
    metadata: { order: order.id },
  });
  return data.authorization_url as string;
}

/** Ask Paystack whether this payment really happened, and record it if so. */
export async function confirmPayment(reference: string) {
  if (!secret) return false;
  const order = await anyOrder(orderOf(reference));
  if (!order) return false;
  const data = await paystack(`/transaction/verify/${encodeURIComponent(reference)}`);
  if (data.status === "failed" && data.gateway_response) await rememberFailure(order.id, String(data.gateway_response));
  if (data.status !== "success" || data.currency !== "NGN" || data.amount < order.total * 100) return false;
  await markPaid(order.id, reference);
  return true;
}

export function signedByPaystack(body: string, signature: string | null) {
  if (!secret || !signature) return false;
  const expected = Buffer.from(createHmac("sha512", secret).update(body).digest("hex"));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
