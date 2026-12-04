// Money figures for the dashboard, worked out from the orders themselves.
import "server-only";
import { COVERS, SIZES, type Order } from "@/lib/shop";
import { allOrders } from "./orders";

const TZ = "Africa/Lagos";
const dayOf = (iso: string | number) => new Date(iso).toLocaleDateString("en-CA", { timeZone: TZ });

export type Sales = {
  today: number;
  month: number;
  allTime: number;
  refundsOwed: number;
  days: [label: string, naira: number][];
  months: [label: string, naira: number][];
  formats: [label: string, copies: number][];
};

/** An order counts on the day it was paid, unless it was later cancelled. */
const paidAt = (o: Order) => (o.status === "cancelled" ? null : o.events.find((e) => e.status === "paid")?.at ?? null);

export async function sales(): Promise<Sales> {
  const orders = await allOrders();
  const byDay = new Map<string, number>();
  const formats = new Map<string, number>();
  let allTime = 0;
  for (const o of orders) {
    const at = paidAt(o);
    if (!at) continue;
    allTime += o.total;
    byDay.set(dayOf(at), (byDay.get(dayOf(at)) ?? 0) + o.total);
    const format = `${SIZES[o.size]} · ${COVERS[o.cover]}`;
    formats.set(format, (formats.get(format) ?? 0) + o.copies);
  }

  const now = Date.now();
  const days = Array.from({ length: 14 }, (_, i) => {
    const at = now - (13 - i) * 86_400_000;
    return [new Date(at).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: TZ }), byDay.get(dayOf(at)) ?? 0] as [string, number];
  });
  const [year, month] = dayOf(now).split("-").map(Number);
  const months = Array.from({ length: 6 }, (_, i) => {
    const date = new Date(Date.UTC(year, month - 1 - (5 - i), 1, 12));
    const key = date.toISOString().slice(0, 7);
    const total = [...byDay].reduce((sum, [day, n]) => (day.startsWith(key) ? sum + n : sum), 0);
    return [date.toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: TZ }), total] as [string, number];
  });

  return {
    today: days[13][1],
    month: months[5][1],
    allTime,
    refundsOwed: orders.filter((o) => o.refundDue).reduce((sum, o) => sum + o.total, 0),
    days,
    months,
    formats: [...formats].sort((a, b) => b[1] - a[1]).slice(0, 6),
  };
}
