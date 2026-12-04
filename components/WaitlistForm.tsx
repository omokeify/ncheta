"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, type CSSProperties, type FormEvent } from "react";
import { validateWaitlist, type WaitlistErrors, type WaitlistInput } from "@/lib/waitlist";
import { Button, TextField } from "./ds";

const SOURCE_KEY = "ncheta-source";
export const JOINED_KEY = "ncheta-joined";

/** Remembers which tagged link the visitor arrived on (?utm_source= or ?ref=). */
export function rememberSource() {
  const query = new URLSearchParams(window.location.search);
  const source = query.get("utm_source") ?? query.get("ref");
  if (source) sessionStorage.setItem(SOURCE_KEY, source.slice(0, 60));
}

export function WaitlistForm({ style }: { style?: CSSProperties }) {
  const router = useRouter();
  const uid = useId(); // field ids stay unique if a page ever has two forms
  const [errors, setErrors] = useState<WaitlistErrors>({});
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(rememberSource, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const website = String(data.get("website") ?? "");
    const input: WaitlistInput = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      marketing: data.get("marketing") === "on",
      source: sessionStorage.getItem(SOURCE_KEY) ?? "direct",
    };
    const found = validateWaitlist(input);
    setErrors(found);
    setFailure("");
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      const res = await fetch("/api/waitlist", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...input, website }) });
      if (!res.ok) throw new Error(String(res.status));
      const { emailed } = (await res.json()) as { emailed: boolean };
      // Kept in the tab, not the address bar, so personal details stay out of history and logs.
      sessionStorage.setItem(JOINED_KEY, JSON.stringify({ name: input.name.trim(), email: input.email.trim(), emailed }));
      router.push("/waitlist/confirmed");
    } catch {
      setFailure("We couldn’t save your details. Please try again.");
      setBusy(false);
    }
  }

  return (
    <form aria-label="Join the waitlist" noValidate onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 20, ...style }}>
      <TextField id={`${uid}name`} label="Full name" name="name" placeholder="Adaeze Okafor" error={errors.name} />
      <TextField id={`${uid}email`} label="Email" name="email" type="email" placeholder="you@example.com" error={errors.email} />
      <TextField id={`${uid}phone`} label="Phone number" name="phone" prefix="+234" inputMode="tel" placeholder="803 123 4567"
        hint="For WhatsApp updates when we launch." error={errors.phone} />
      <label style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 15, lineHeight: "22px", color: "#3D4A4A" }}>
        <input type="checkbox" name="marketing" style={{ width: 22, height: 22, margin: 0, accentColor: "#243838", flex: "none" }} />
        Send me tips and offers from Ncheta. You can stop any time.
      </label>
      {/* For bots only: see the API route. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
      {failure ?<p role="alert" style={{ margin: 0, color: "#C0281C", fontSize: 14 }}>{failure}</p> : null}
      <Button type="submit" size="lg" full disabled={busy}>{busy ? "Joining…" : "Join the waitlist"}</Button>
      <p style={{ margin: 0, fontSize: 13, lineHeight: "20px", color: "#5B6767" }}>
        By joining you agree to our <Link href="/privacy">privacy notice</Link>.
      </p>
    </form>
  );
}
