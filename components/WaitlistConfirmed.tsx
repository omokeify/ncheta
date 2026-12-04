"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Button } from "./ds";
import { JOINED_KEY } from "./WaitlistForm";

type Joined = { name: string; email: string; emailed: boolean };

/** The greeting, for whoever just signed up in this tab. */
export function JoinedGreeting() {
  const [joined, setJoined] = useState<Joined | null>(null);
  useEffect(() => {
    try {
      setJoined(JSON.parse(sessionStorage.getItem(JOINED_KEY) ?? "null"));
    } catch {
      // Storage blocked: the page still says they're on the list.
    }
  }, []);
  const word = joined?.name.split(/\s+/)[0];
  // Typed in a hurry, names often arrive without their capital.
  const first = word && word[0].toUpperCase() + word.slice(1);

  return (
    <>
      <h1 style={{ margin: 0, fontSize: 44, lineHeight: "44px", fontWeight: 700, letterSpacing: "-0.035em", color: "#B2FA63", overflowWrap: "anywhere" }}>
        {first ? `You’re on the list, ${first}.` : "You’re on the list."}
      </h1>
      <p style={{ margin: 0, fontSize: 16, lineHeight: "24px", color: "#C3CCC6", overflowWrap: "anywhere" }}>
        {joined?.emailed ? `Check ${joined.email} for our confirmation. ` : ""}We’ll WhatsApp you the day Ncheta opens in your city.
      </p>
    </>
  );
}

// Sign-ups from these links show as "friend" in the console.
const inviteLink = () => `${window.location.origin}/waitlist?ref=friend`;

export function InviteButtons({ style }: { style?: CSSProperties }) {
  const [copied, setCopied] = useState("");

  function share() {
    const text = `I joined the Ncheta waitlist. Join me: ${inviteLink()}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(inviteLink());
      setCopied("Link copied");
    } catch {
      setCopied(inviteLink()); // copying was refused, so show it to copy by hand
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, ...style }}>
      <Button variant="primary" size="lg" full onClick={share}>Share on WhatsApp</Button>
      <Button variant="secondary" size="lg" full onClick={copy}>Copy invite link</Button>
      <p role="status" style={{ margin: 0, minHeight: 0, fontSize: 14, textAlign: "center", color: "#3D4A4A", overflowWrap: "anywhere" }}>{copied}</p>
    </div>
  );
}
