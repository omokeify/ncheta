import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/server/data";
import { readCart } from "@/lib/server/shop/cart";
import { addresses } from "@/lib/server/shop/orders";
import { zones } from "@/lib/server/shop/settings";
import Screen from "@/screens/ScreenS218Delivery";

export const metadata: Metadata = { title: "Delivery" };

export default async function Page() {
  const user = await requireUser();
  const cart = await readCart();
  if (!cart) redirect("/order");
  return <Screen bookId={cart.bookId} saved={await addresses(user.id)} zones={await zones()} selected={cart.addressId} />;
}
