// Lookups several order pages share.
import "server-only";
import { notFound } from "next/navigation";
import { requireUser } from "../data";
import { orderFor } from "./orders";

export type Query = Promise<Record<string, string | string[] | undefined>>;

export async function one(query: Query, name: string) {
  const value = (await query)[name];
  return typeof value === "string" ? value : "";
}

/** The signed-in person's order named in the address, or a not-found page. */
export async function myOrder(query: Query) {
  const user = await requireUser();
  const order = await orderFor(user.id, await one(query, "order"));
  if (!order) notFound();
  return order;
}
