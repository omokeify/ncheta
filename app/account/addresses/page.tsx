import type { Metadata } from "next";
import Link from "next/link";
import { removeAddress } from "@/app/actions/account";
import { AppScreen } from "@/components/AppScreen";
import { Header } from "@/components/shop/parts";
import { addressText } from "@/lib/shop";
import { requireUser } from "@/lib/server/data";
import { addresses } from "@/lib/server/shop/orders";

export const metadata: Metadata = { title: "Addresses" };

export default async function Page() {
  const saved = await addresses((await requireUser()).id);
  return (
    <AppScreen className="s-account" background="#FFFFFF">
      <Header back="/account" title="Addresses" />
      <div className="shop-body">
        {saved.map((a) => (
          <div key={a.id} className="card shop-list">
            <div>
              <b>{a.label} · {a.name}</b>
              <p className="p">{addressText(a)}</p>
            </div>
            <div className="row">
              <Link className="text-button" href={`/account/addresses/edit?id=${a.id}`}>Edit</Link>
              <form action={removeAddress}>
                <input type="hidden" name="id" value={a.id} />
                <button type="submit" className="text-button danger">Delete</button>
              </form>
            </div>
          </div>
        ))}
        {saved.length ? null : <p className="p">No saved addresses yet. The ones you use at checkout are kept here.</p>}
        <p className="p small">Changing or deleting an address here doesn’t change orders you have already placed.</p>
      </div>
      <div className="shop-foot">
        <Link className="cta" href="/account/addresses/edit">Add an address</Link>
      </div>
    </AppScreen>
  );
}
