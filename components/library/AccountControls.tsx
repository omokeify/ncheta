"use client";

import { useOptimistic, useTransition } from "react";
import { setEmailUpdates, setWhatsAppUpdates } from "@/app/actions/account";
import { setMarketingConsent, signOut } from "@/app/actions/auth";
import { resetUploads } from "./upload-queue";

function Toggle({ on, label, save }: { on: boolean; label: string; save: (on: boolean) => Promise<unknown> }) {
  const [shown, setShown] = useOptimistic(on);
  const [, start] = useTransition();
  return (
    <button
      type="button"
      data-live
      className={shown ? "toggle on" : "toggle"}
      role="switch"
      aria-checked={shown}
      aria-label={label}
      onClick={() =>
        start(async () => {
          setShown(!shown);
          await save(!shown);
        })
      }
    />
  );
}

export const MarketingToggle = ({ on }: { on: boolean }) => <Toggle on={on} label="Tips and offers" save={setMarketingConsent} />;
export const EmailToggle = ({ on }: { on: boolean }) => <Toggle on={on} label="Email updates" save={setEmailUpdates} />;

/** `phone` is empty for someone who logs in by email, so they are asked for a number first. */
export function WhatsAppToggle({ on, phone }: { on: boolean; phone: string }) {
  const save = (next: boolean) => {
    const number = next && !phone ? prompt("Which WhatsApp number should we message?") : phone;
    return number === null ? Promise.resolve() : setWhatsAppUpdates(next, number);
  };
  return <Toggle on={on} label="WhatsApp updates" save={save} />;
}

export function LogOut() {
  return (
    <form action={signOut} onSubmit={resetUploads}>
      <button type="submit" className="cta2" style={{ width: "100%" }}>Log out</button>
    </form>
  );
}
