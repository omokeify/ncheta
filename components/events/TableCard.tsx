"use client";

// The card that stands on the tables: it can be printed, or its QR code saved for a designer.
import { useEffect, useRef, useState } from "react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import { Logo } from "@/components/Logo";
import { dotted, eventPath } from "@/lib/events";

export function TableCard({ code, name, date, city }: { code: string; name: string; date: string; city: string }) {
  // The QR code holds the full address, which only the browser knows here.
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState("");
  const large = useRef<HTMLDivElement>(null);
  useEffect(() => setUrl(new URL(eventPath(code), location.origin).href), [code]);

  function save() {
    const canvas = large.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `event-qr-${code}.png`;
    link.click();
  }

  return (
    <>
      <div className="table-card">
        <p className="mono">{[dotted(date), city].filter(Boolean).join(" · ")}</p>
        <p className="title">{name}</p>
        <p>Took a photo today? Share it with us.</p>
        <div className="frame">
          {url ? <QRCodeSVG value={url} level="M" size={170} marginSize={2} title={`QR code to add photos to ${name}`} /> : null}
        </div>
        <p className="how">
          Scan with your phone camera.
          <br />
          No app, no sign-up.
        </p>
        {url ? <p className="mono link">{url.replace(/^https?:\/\//, "")}</p> : null}
        <Logo tone="ink" style={{ width: "120px", height: "32px" }} />
        <p className="mono">Memories kept by Ncheta</p>
      </div>
      <div className="stack no-print">
        <button type="button" className="cta" onClick={() => window.print()}>Print the card</button>
        <button type="button" className="cta2" disabled={!url} onClick={save}>Save the QR code</button>
        <button type="button" className="text-button" disabled={!url} onClick={() => navigator.clipboard?.writeText(url).then(() => setCopied("Link copied"), () => setCopied(url))}>Copy the link</button>
        <p role="status" className="p small" style={{ overflowWrap: "anywhere" }}>{copied}</p>
      </div>
      <div ref={large} hidden>
        {url ? <QRCodeCanvas value={url} level="M" size={1024} marginSize={4} /> : null}
      </div>
    </>
  );
}
