import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { testPay } from "@/app/actions/shop";
import { AppScreen } from "@/components/AppScreen";
import { Header } from "@/components/shop/parts";
import { naira } from "@/lib/shop";
import { myOrder, type Query } from "@/lib/server/shop/pages";
import { testPayments } from "@/lib/server/shop/paystack";

export const metadata: Metadata = { title: "Test payment" };

// Stands in for Paystack's payment page on a development computer. No money moves.
export default async function Page({ searchParams }: { searchParams: Query }) {
  const order = await myOrder(searchParams);
  if (!testPayments || order.status !== "pending_payment") notFound();
  return (
    <AppScreen className="shop-test-pay" background="#FFFFFF">
      <Header back={`/order/status?order=${order.id}`} title="Test payment" sub={`Order ${order.id}`} />
      <div className="shop-body">
        <p className="dev-note">Paystack isn’t connected, so no money moves. This page only exists in development.</p>
        <p className="money">{naira(order.total)}</p>
        <form action={testPay} className="stack">
          <input type="hidden" name="order" value={order.id} />
          <button type="submit" className="cta" name="result" value="success">Pretend the payment worked</button>
          <button type="submit" className="cta2" name="result" value="fail">Pretend it failed</button>
        </form>
      </div>
    </AppScreen>
  );
}
