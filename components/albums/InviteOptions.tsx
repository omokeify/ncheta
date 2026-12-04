"use client";

// The choice of what the link allows, and the ways to send it.
import { useOptimistic, useState, useTransition } from "react";
import { chooseShareMode } from "@/app/actions/albums";
import { sharePath, type ShareMode } from "@/lib/shares";

const MODES: [ShareMode, string, string][] = [
  ["view", "View photos", "No account needed"],
  ["add", "View and add photos", "Quick sign-up with a code"],
];

export function InviteOptions({ code, mode, album }: { code: string; mode: ShareMode; album: string }) {
  const [shown, setShown] = useOptimistic(mode);
  const [busy, start] = useTransition();
  const [copied, setCopied] = useState("");
  const link = () => new URL(sharePath(code), location.origin).href;

  const whatsapp = () =>
    window.open(`https://wa.me/?text=${encodeURIComponent(`${shown === "add" ? "Add your photos to" : "See"} “${album}” on Ncheta: ${link()}`)}`, "_blank", "noopener");

  async function copy() {
    try {
      await navigator.clipboard.writeText(link());
      setCopied("Link copied");
    } catch {
      setCopied(link()); // copying was refused, so show it to copy by hand
    }
  }

  return (
    <>
      <fieldset className="methods" data-live>
        <legend className="h2">People with the link can</legend>
        {MODES.map(([id, title, note]) => (
          <label key={id} className={`card choice${shown === id ? " sel" : ""}`}>
            <input
              type="radio"
              name="mode"
              checked={shown === id}
              onChange={() =>
                start(async () => {
                  setShown(id);
                  await chooseShareMode(code, id);
                })
              }
            />
            <span><b>{title}</b><span className="mono">{note}</span></span>
          </label>
        ))}
      </fieldset>
      <button type="button" className="cta" disabled={busy} onClick={whatsapp}>Send invite on WhatsApp</button>
      <button type="button" className="cta2" disabled={busy} onClick={copy}>Copy invite link</button>
      <p role="status" className="p small" style={{ overflowWrap: "anywhere" }}>{copied}</p>
    </>
  );
}
