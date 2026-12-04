import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { UserError } from "@/lib/server/config";
import { requireUser } from "@/lib/server/data";
import { readCart } from "@/lib/server/shop/cart";
import { quote } from "@/lib/server/shop/orders";
import { paymentsReady } from "@/lib/server/shop/paystack";
import { coverOf } from "@/lib/server/shop/view";
import Screen from "@/screens/ScreenS219ReviewPay";

export const metadata: Metadata = { title: "Review and pay" };

export default async function Page() {
  const user = await requireUser();
  const cart = await readCart();
  if (!cart) redirect("/order");
  if (!cart.addressId) redirect("/order/delivery");
  // Prices may have changed since the earlier steps; if the choice no longer works, go back to it.
  const ignore = (error: unknown) => {
    if (error instanceof UserError) return null;
    throw error;
  };
  // A code that has stopped working is said so, and the order is shown at full price.
  let codeProblem = "";
  const q = (cart.code
    ? await quote(user.id, cart, cart.addressId, cart.code).catch((error) => {
        if (error instanceof UserError) codeProblem = error.message;
        return ignore(error);
      })
    : null) ?? (await quote(user.id, cart, cart.addressId).catch(ignore));
  if (!q?.address || !q.zone || q.delivery === null) redirect("/order");
  return (
    <Screen
      cover={await coverOf(user.id, q.book.title, q.book.book)}
      size={cart.size} finish={cart.cover} copies={cart.copies} pages={q.book.pages}
      subtotal={q.subtotal} delivery={q.delivery} total={q.total} zone={q.zone.name} address={q.address}
      needsEmail={!user.email} ready={paymentsReady}
      discount={q.discount} codeProblem={codeProblem}
    />
  );
}
