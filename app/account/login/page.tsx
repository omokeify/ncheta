import type { Metadata } from "next";
import { AppScreen } from "@/components/AppScreen";
import { AddLoginForm } from "@/components/library/account-forms";
import { Header } from "@/components/shop/parts";
import { requireUser } from "@/lib/server/data";

export const metadata: Metadata = { title: "Log-in methods" };

export default async function Page() {
  const user = await requireUser();
  return (
    <AppScreen className="s-account" background="#FFFFFF">
      <Header back="/account" title="Log-in methods" />
      <div className="shop-body">
        <div className="card shop-list">
          <div className="row"><span className="p">Phone</span><b style={{ overflowWrap: "anywhere" }}>{user.phone ?? "Not added"}</b></div>
          <div className="row"><span className="p">Email</span><b style={{ overflowWrap: "anywhere" }}>{user.email ?? "Not added"}</b></div>
        </div>
        {user.phone ? null : <AddLoginForm kind="phone" />}
        {user.email ? null : <AddLoginForm kind="email" />}
        {user.email ? <p className="p small">Google log in works too, when your Google account uses {user.email}.</p> : null}
      </div>
    </AppScreen>
  );
}
