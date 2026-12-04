import type { Metadata } from "next";
import Link from "next/link";
import { AppScreen } from "@/components/AppScreen";
import { DeleteAccountForm } from "@/components/library/account-forms";
import { Header } from "@/components/shop/parts";
import { cannotClose } from "@/lib/server/account";
import { requireUser } from "@/lib/server/data";

export const metadata: Metadata = { title: "Delete account" };

export default async function Page() {
  const reason = await cannotClose((await requireUser()).id);
  return (
    <AppScreen className="s-account" background="#FFFFFF">
      <Header back="/account" title="Delete account" />
      <div className="shop-body">
        {reason ? (
          <>
            <p className="p">{reason}</p>
            <Link className="cta2" href="/orders">See my orders</Link>
          </>
        ) : (
          <>
            <h2 className="h2">This can’t be undone</h2>
            <p className="p">
              Your photos, videos, albums, book designs, Memory Cards, saved addresses and notifications are deleted. QR codes on books and cards you
              already have will stop working, and those books can’t be reprinted.
            </p>
            <p className="p">We keep the records of orders you paid for, including the delivery details, for our accounts.</p>
            <p className="p">Photos you added to someone else’s shared album stay with them. Download anything you want to keep first.</p>
            <DeleteAccountForm />
          </>
        )}
      </div>
    </AppScreen>
  );
}
