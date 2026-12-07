"use client";

// Paying to download the book as PDF files.
import { useEffect, useRef, useState } from "react";
import { startDownload } from "@/app/actions/download";
import { DOWNLOAD_PRICE } from "@/lib/download";

const KEY = (bookId: string) => `ncheta-download:${bookId}`;

function remembered(bookId: string) {
  try {
    return localStorage.getItem(KEY(bookId));
  } catch {
    return null;
  }
}

/** `ready` saves what is waiting and gives the book's id, or nothing if it couldn't be saved. */
export function DownloadDialog({ ready, onClose }: { ready: () => Promise<string | null>; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState("");
  const [needsEmail, setNeedsEmail] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [paid, setPaid] = useState<string | null>(null);

  useEffect(() => {
    dialog.current?.showModal();
    void ready().then((id) => id && setPaid(remembered(id)));
    // Once, as the box opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function pay() {
    setBusy(true);
    setMessage("");
    const id = await ready();
    const result = id ? await startDownload(id, email).catch(() => ({ error: "No connection. Try again." })) : { error: "Your latest changes aren’t saved yet." };
    if ("url" in result) {
      try {
        localStorage.setItem(KEY(id!), result.reference);
      } catch {
        // The address of the download page still works.
      }
      return window.location.assign(result.url);
    }
    setMessage(result.error);
    setNeedsEmail((was) => was || ("needsEmail" in result && !!result.needsEmail));
    setBusy(false);
  }

  return (
    <dialog ref={dialog} className="phone-dialog check-dialog" aria-label="Download your book" onClose={onClose}>
      <div className="inner">
        <div className="row">
          <h2 className="h2">Download your book</h2>
          <button type="button" className="bare" aria-label="Close" onClick={onClose}>
            ✕
          </button>
        </div>
        <p className="p">
          ₦{DOWNLOAD_PRICE} gets you PDF files of the book as it is now. If you change it afterwards, downloading again is a new payment. QR codes are left out: they open the online copy of a printed book.
        </p>
        {needsEmail ? (
          <label className="field">
            Email for your receipt
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
        ) : null}
        {message ? <p role="alert">{message}</p> : null}
        <div className="actions">
          {paid ? (
            <a className="link" href={`/download?reference=${encodeURIComponent(paid)}`}>
              Open my last download
            </a>
          ) : null}
          <button type="button" className="cta" disabled={busy} onClick={pay}>
            {busy ? "Opening payment…" : `Pay ₦${DOWNLOAD_PRICE}`}
          </button>
        </div>
      </div>
    </dialog>
  );
}
