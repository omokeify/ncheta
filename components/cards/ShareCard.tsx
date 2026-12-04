"use client";

import Link from "next/link";
import { useRef, useState, useTransition } from "react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import { deleteCard, setCardOn } from "@/app/actions/cards";

type Props = { code: string; url: string; title: string; colour: string; on: boolean; empty: boolean; video: boolean };

export function ShareCard({ code, url, title, colour, on, empty, video }: Props) {
  const [live, setLive] = useState(on);
  const [copied, setCopied] = useState(false);
  const [asked, setAsked] = useState(false);
  const [problem, setProblem] = useState("");
  const [busy, start] = useTransition();
  const print = useRef<HTMLDivElement>(null);

  const turn = () =>
    start(async () => {
      const next = !live;
      setProblem("");
      const { error } = await setCardOn(code, next);
      if (error) setProblem(error);
      else setLive(next);
    });

  const remove = () =>
    start(async () => {
      const result = await deleteCard(code);
      if (result?.error) setProblem(result.error);
    });

  const saveQr = () => {
    const link = document.createElement("a");
    link.href = print.current!.querySelector("canvas")!.toDataURL("image/png");
    link.download = `memory-card-qr-${code}.png`;
    link.click();
  };

  return (
    <div className="card-share" data-live>
      {empty ? <p className="tip">This card is still empty. Add a message or photos before you send it.</p> : null}
      <div className="card-qr" style={{ background: colour }}>
        <div>
          <QRCodeSVG value={url} level="M" size={180} title={`QR code for ${title}`} />
        </div>
        <p>{title}</p>
      </div>
      {/* A large copy, for saving. */}
      <div ref={print} hidden>
        <QRCodeCanvas value={url} level="M" size={1024} marginSize={4} />
      </div>

      <div className="card card-link">
        <span className="mono">{url.replace(/^https?:\/\//, "")}</span>
        <button type="button" className="chip" onClick={() => navigator.clipboard?.writeText(url).then(() => setCopied(true), () => setProblem("Couldn’t copy. Select the link and copy it."))}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {live ? (
        <>
          <a className="cta" href={`https://wa.me/?text=${encodeURIComponent(`I made you a Memory Card: ${url}`)}`} target="_blank" rel="noopener noreferrer">
            Send on WhatsApp
          </a>
          <button type="button" className="cta2" onClick={saveQr}>
            Save QR image
          </button>
        </>
      ) : null}
      <Link className="cta2" href={`/c/${code}`} target="_blank">
        Open the card
      </Link>

      <div className="row">
        <div>
          <p className="card-strong">Link is {live ? "on" : "off"}</p>
          <p className="mono card-muted">{live ? "Anyone with the link can open it" : "Nobody else can open it now"}</p>
        </div>
        <button type="button" className={live ? "toggle on" : "toggle"} role="switch" aria-checked={live} aria-label="Card link on" disabled={busy} onClick={turn} />
      </div>
      {video ? <p className="mono card-muted">Videos are shared as the original file, which can include where it was filmed.</p> : null}

      {asked ? (
        <div className="card card-ask">
          <p className="p">Delete this card? Its link will stop working. Your photos stay in your library.</p>
          <button type="button" className="cta danger-fill" disabled={busy} onClick={remove}>
            {busy ? "Deleting…" : "Delete card"}
          </button>
          <button type="button" className="text-button" onClick={() => setAsked(false)}>
            Keep it
          </button>
        </div>
      ) : (
        <button type="button" className="text-button danger" onClick={() => setAsked(true)}>
          Delete this card
        </button>
      )}
      {problem ? (
        <p className="form-error" role="alert">
          {problem}
        </p>
      ) : null}
    </div>
  );
}
