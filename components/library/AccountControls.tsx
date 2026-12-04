"use client";

import { useOptimistic, useTransition } from "react";
import { setMarketingConsent, signOut } from "@/app/actions/auth";
import { resetUploads } from "./upload-queue";

export function MarketingToggle({ on }: { on: boolean }) {
  const [shown, setShown] = useOptimistic(on);
  const [, start] = useTransition();
  return (
    <button
      type="button"
      data-live
      className={shown ? "toggle on" : "toggle"}
      role="switch"
      aria-checked={shown}
      aria-label="Tips and offers"
      onClick={() =>
        start(async () => {
          setShown(!shown);
          await setMarketingConsent(!shown);
        })
      }
    />
  );
}

export function LogOut() {
  return (
    <form action={signOut} onSubmit={resetUploads}>
      <button type="submit" className="cta2" style={{ width: "100%" }}>Log out</button>
    </form>
  );
}
