"use client";

// Add from phone (D-06) and the page-turning preview (D-07).

import { type ReactNode, useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { phoneArrivals, phoneLink } from "@/app/actions/events";
import { phonePath } from "@/lib/events";
import type { Problem } from "./checks";
import { Icon } from "./icons";
import { templateById, type Book, type Photo, type TemplateId, CATEGORIES, pageCount, warnings } from "./model";
import { useOfferedTemplates } from "./templates-context";
import { PAGE_H, PAGE_W, SinglePage } from "./PageView";

/** A modal dialog: the browser keeps focus inside and closes it on Escape. */
function Modal({ label, className, onClose, children }: { label: string; className: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {children}
    </dialog>
  );
}

export function PhoneDialog({ signedIn, onArrived, onClose }: { signedIn: boolean; onArrived: (ids: string[]) => void; onClose: () => void }) {
  const [link, setLink] = useState<{ code: string; expires: number } | null>(null);
  const [round, setRound] = useState(0);
  const [count, setCount] = useState(0);
  const [expired, setExpired] = useState(false);
  const [problem, setProblem] = useState("");
  const seen = useRef(new Set<string>());
  // The latest one, without restarting the checks each time the Studio redraws.
  const arrived = useRef(onArrived);
  arrived.current = onArrived;

  useEffect(() => {
    if (!signedIn) return;
    let live = true;
    setLink(null);
    setExpired(false);
    setProblem("");
    phoneLink()
      .then((made) => live && setLink(made))
      .catch(() => live && setProblem("We couldn’t make a code. Check your connection and try again."));
    return () => void (live = false);
  }, [signedIn, round]);

  useEffect(() => {
    if (!link) return;
    const check = async () => {
      if (Date.now() > link.expires) return setExpired(true);
      const ids = await phoneArrivals(link.code).catch(() => []);
      const fresh = ids.filter((id) => !seen.current.has(id));
      if (!fresh.length) return;
      fresh.forEach((id) => seen.current.add(id));
      setCount(seen.current.size);
      arrived.current(fresh);
    };
    const timer = setInterval(check, 3000);
    return () => clearInterval(timer);
  }, [link]);

  return (
    <Modal label="Add photos from your phone" className="phone-dialog" onClose={onClose}>
      <div className="inner">
        <div className="qrbox">
          <span>
            {link && !expired ? (
              <QRCodeSVG value={new URL(phonePath(link.code), location.origin).href} level="M" size={152} title="QR code that adds photos from your phone" />
            ) : (
              <Icon name="qr" size={120} />
            )}
          </span>
        </div>
        <div className="steps-col">
          <div className="row">
            <h2 className="h2">Add from your phone</h2>
            <button type="button" className="bare" aria-label="Close" onClick={onClose}>
              <Icon name="close" />
            </button>
          </div>
          {signedIn ? (
            <>
              <ol>
                <li>Open your phone camera</li>
                <li>Scan this code</li>
                <li>Pick photos from your gallery</li>
              </ol>
              <p className="p">They appear here as they upload, and save to your library too. The code works for 15 minutes. Anyone who scans it can add photos, so don’t share it.</p>
              {problem || expired ? (
                <>
                  <p className="p" role="alert">{problem || "That code has expired."}</p>
                  <button type="button" className="mini dark" onClick={() => setRound(round + 1)}>Make a new code</button>
                </>
              ) : (
                <div className="waiting" role="status">
                  <i />
                  {count ? `${count} ${count === 1 ? "photo" : "photos"} added. Keep this open for more.` : link ? "Waiting for your phone…" : "Making your code…"}
                </div>
              )}
            </>
          ) : (
            <p className="p">Log in to add photos from your phone, so there’s a library to keep them in.</p>
          )}
        </div>
      </div>
    </Modal>
  );
}

/** What to look at before ordering, page by page. */
export function CheckDialog({ problems, onGo, onOrder, onClose }: { problems: Problem[]; onGo: (problem: Problem) => void; /** Set when the check stood in the way of ordering. */ onOrder?: () => void; onClose: () => void }) {
  const where = ({ spread, side }: Problem) => (spread === 0 ? (side === 0 ? "Back cover" : "Front cover") : `Page ${spread * 2 - 1 + side}`);
  return (
    <Modal label="Check your book" className="phone-dialog check-dialog" onClose={onClose}>
      <div className="inner steps-col">
        <div className="row">
          <h2 className="h2">{problems.length ? "Check these before you order" : "Nothing to fix"}</h2>
          <button type="button" className="bare" aria-label="Close" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>
        {problems.length ? (
          <ul className="check-list">
            {problems.map((p) => (
              <li key={`${p.spread}-${p.side}-${p.text}`}>
                <button type="button" onClick={() => onGo(p)}>
                  <b>{where(p)}</b>
                  <span>{p.text}</span>
                  <i>Show</i>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p">No empty spaces, blurry photos, placeholder words or words near an edge were found. Read your book through in Preview too: spelling and names are not checked.</p>
        )}
        <div className="actions">
          <button type="button" className="cta2" onClick={onClose}>
            Keep editing
          </button>
          {onOrder ? (
            <button type="button" className="cta" onClick={onOrder}>
              Order anyway
            </button>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}

export function NewBookDialog({ current, keeps, onStart, onClose }: { current: TemplateId; /** Whether the open book is kept beside the new one. */ keeps: boolean; onStart: (title: string, template: TemplateId) => void; onClose: () => void }) {
  const [title, setTitle] = useState("");
  const offered = useOfferedTemplates();
  const [template, setTemplate] = useState(offered.includes(current) ? current : offered[0]);
  return (
    <Modal label="Start a new book" className="phone-dialog new-dialog" onClose={onClose}>
      <form
        className="steps-col"
        onSubmit={(e) => {
          e.preventDefault();
          onStart(title.trim() || "Our book", template);
        }}
      >
        <h2 className="h2">Start a new book</h2>
        <p className="p">You get 40 empty pages. {keeps ? "The book you have open stays saved in your account." : "This replaces the book you have open. Undo brings it back until you close this page."}</p>
        <label className="field">
          Book title
          <input value={title} maxLength={40} placeholder="For example, Ada & Emeka" onChange={(e) => setTitle(e.target.value)} autoFocus />
        </label>
        <label className="field">
          Template
          <select value={template} onChange={(e) => setTemplate(e.target.value as TemplateId)}>
            {CATEGORIES.map((category) => (
              <optgroup key={category} label={category}>
                {offered
                  .filter((id) => templateById(id).categories[0] === category)
                  .map((id) => (
                    <option key={id} value={id}>
                      {templateById(id).name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="actions">
          <button type="button" className="cta2" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="cta">
            Start book
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function Preview({ book, photos, start, onOrder, onClose }: { book: Book; photos: Map<string, Photo>; start: number; onOrder: () => void; onClose: () => void }) {
  const [index, setIndex] = useState(start);
  const [turn, setTurn] = useState<{ from: number; forward: boolean } | null>(null);
  const [scale, setScale] = useState(1);
  const last = book.spreads.length - 1;
  const low = book.spreads.reduce((n, s, i) => n + warnings(s, i, photos), 0);

  useEffect(() => {
    const fit = () => setScale(Math.min((window.innerWidth - 120) / (PAGE_W * 2), (window.innerHeight - 240) / PAGE_H, 1.6));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const go = (step: number) => {
    const next = Math.min(last, Math.max(0, index + step));
    if (next === index) return;
    setTurn({ from: index, forward: step > 0 });
    setIndex(next);
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  // While a leaf turns, the page it uncovers shows beneath and the page it will cover stays until it lands.
  const leftIndex = turn?.forward ? turn.from : index;
  const rightIndex = turn && !turn.forward ? turn.from : index;
  const props = { book, photos };

  return (
    <Modal label="Preview" className="preview" onClose={onClose}>
      <header>
        <button type="button" className="back ghost" aria-label="Back to Studio" onClick={onClose}>
          <Icon name="back" size={22} />
        </button>
        <div>
          <p className="name">Preview · {book.title}</p>
          <p className="mono">How your printed book will look</p>
        </div>
        <span className="spacer" />
        <span className={low ? "status warn" : "status"}>
          <Icon name={low ? "warn" : "check"} size={18} />
          {low ? `${low} may print blurry` : "No blurry photos"}
        </span>
        <button type="button" className="ctal" onClick={onOrder}>
          Order
        </button>
      </header>
      <div className="preview-body">
        <div style={{ width: PAGE_W * 2 * scale, height: PAGE_H * scale }}>
          <div className="flip" style={{ transform: `scale(${scale})` }}>
            <div className="flip-page left">
              <SinglePage {...props} index={leftIndex} side={0} />
            </div>
            <div className="flip-page right">
              <SinglePage {...props} index={rightIndex} side={1} />
            </div>
            {turn ? (
              <div key={`${turn.from}-${index}`} className={turn.forward ? "leaf forward" : "leaf backward"} onAnimationEnd={() => setTurn(null)}>
                <div className="face">
                  <SinglePage {...props} index={turn.forward ? turn.from : index} side={1} />
                </div>
                <div className="face reverse">
                  <SinglePage {...props} index={turn.forward ? index : turn.from} side={0} />
                </div>
              </div>
            ) : null}
          </div>
        </div>
        <div className="pager">
          <button type="button" className="back ghost" aria-label="Previous pages" disabled={index === 0} onClick={() => go(-1)}>
            <Icon name="back" />
          </button>
          <span className="mono" aria-live="polite">
            {index === 0 ? "Cover" : `Pages ${index * 2 - 1}–${index * 2} of ${pageCount(book)}`}
          </span>
          <button type="button" className="back ghost" aria-label="Next pages" disabled={index === last} onClick={() => go(1)}>
            <Icon name="next" />
          </button>
        </div>
      </div>
    </Modal>
  );
}
