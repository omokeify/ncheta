"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { applyCode, cancelOrder, chooseAddress, chooseBook, editAddress, findBook, payAgain, placeOrder, type ShopState } from "@/app/actions/shop";
import {
  BANDS, COVERS, MAX_COPIES, METHODS, OFFERED_SIZES, SIZES, STATES, addressText, bandOf, naira, priceKey, zoneFor,
  type Address, type CoverId, type Method, type Prices, type SizeId, type Zone,
} from "@/lib/shop";
import { keepForm } from "../keepForm";
import { Footer } from "./parts";

type Action = (state: ShopState, form: FormData) => Promise<ShopState>;

function useShop(action: Action) {
  const [state, run, busy] = useActionState(action, {});
  return { run, busy, error: state.error ? <p className="form-error" role="alert">{state.error}</p> : null };
}

/* ---------- Step 1: size, cover, copies ---------- */

export function SetupForm({ bookId, version, pages, prices, start }: {
  bookId: string; version?: number; pages: number; prices: Prices;
  start: { size: SizeId; cover: CoverId; copies: number };
}) {
  const { run, busy, error } = useShop(chooseBook);
  const band = bandOf(pages);
  const price = (s: SizeId, c: CoverId) => (band < 0 ? undefined : prices[priceKey(s, c, band)]);
  const options = OFFERED_SIZES.flatMap((s) => (Object.keys(COVERS) as CoverId[]).map((c) => ({ s, c }))).filter((o) => price(o.s, o.c));
  const first = price(start.size, start.cover) ? start : options[0] ? { ...start, size: options[0].s, cover: options[0].c } : start;
  const [size, setSize] = useState<SizeId>(first.size);
  const [cover, setCover] = useState<CoverId>(first.cover);
  const [copies, setCopies] = useState(start.copies);
  const unit = price(size, cover);

  if (!options.length) {
    return (
      <p className="p shop-pad">
        {band < 0 ? `Books can have up to ${BANDS[BANDS.length - 1].max} pages. This one has ${pages}.` : "Ordering isn’t open yet. Your book is saved."}
      </p>
    );
  }
  return (
    <form onSubmit={keepForm(run)} className="shop-form">
      <input type="hidden" name="bookId" value={bookId} />
      <input type="hidden" name="version" value={version ?? ""} />
      <input type="hidden" name="copies" value={copies} />
      <div className="shop-body">
        <div className="card shop-list">
          <label className="row">
            <span>Size</span>
            <select name="size" value={size} onChange={(e) => setSize(e.target.value as SizeId)}>
              {OFFERED_SIZES.map((s) => <option key={s} value={s}>{SIZES[s]}</option>)}
            </select>
          </label>
          <label className="row">
            <span>Cover</span>
            <select name="cover" value={cover} onChange={(e) => setCover(e.target.value as CoverId)}>
              {(Object.keys(COVERS) as CoverId[]).map((c) => <option key={c} value={c}>{COVERS[c]}</option>)}
            </select>
          </label>
          <div className="row">
            <span>Copies</span>
            <div className="stepper">
              <button type="button" className="back" aria-label="Fewer copies" disabled={copies <= 1} onClick={() => setCopies(copies - 1)}>−</button>
              <output>{copies}</output>
              <button type="button" className="back" aria-label="More copies" disabled={copies >= MAX_COPIES} onClick={() => setCopies(copies + 1)}>+</button>
            </div>
          </div>
        </div>
        {unit ? (
          <div className="row">
            <span className="p">{naira(unit)} per copy</span>
            <span className="money">{naira(unit * copies)}</span>
          </div>
        ) : (
          <p className="form-error">That size and cover can’t be ordered yet.</p>
        )}
        <p className="tip">Extra copies for parents or grandparents? Each one gets the same QR code and book ID.</p>
        {error}
      </div>
      <Footer>
        <button type="submit" className="cta" disabled={busy || !unit}>{busy ? "One moment…" : "Continue to delivery"}</button>
      </Footer>
    </form>
  );
}

/* ---------- Addresses ---------- */

export function AddressFields({ value, state, onState }: { value?: Address; state?: string; onState?: (s: string) => void }) {
  return (
    <div className="stack">
      <label className="shop-field">Recipient’s full name<input name="name" defaultValue={value?.name} autoComplete="name" maxLength={80} required /></label>
      <label className="shop-field">Phone for the courier<input name="phone" type="tel" defaultValue={value?.phone} autoComplete="tel" placeholder="0803 123 4567" required /></label>
      <label className="shop-field">Street address<input name="line" defaultValue={value?.line} autoComplete="street-address" maxLength={160} required /></label>
      <div className="shop-two">
        <label className="shop-field">Town or city<input name="city" defaultValue={value?.city} autoComplete="address-level2" maxLength={60} required /></label>
        <label className="shop-field">State
          <select name="state" {...(onState ? { value: state, onChange: (e) => onState(e.target.value) } : { defaultValue: value?.state ?? "" })} required>
            <option value="" disabled>Choose</option>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>
    </div>
  );
}

export function DeliveryForm({ saved, zones, selected }: { saved: Address[]; zones: Zone[]; selected?: string }) {
  const { run, busy, error } = useShop(chooseAddress);
  const [choice, setChoice] = useState(saved.find((a) => a.id === selected)?.id ?? saved[0]?.id ?? "new");
  const [newState, setNewState] = useState("");
  const state = choice === "new" ? newState : saved.find((a) => a.id === choice)?.state ?? "";
  const zone = state ? zoneFor(zones, state) : null;

  return (
    <form onSubmit={keepForm(run)} className="shop-form">
      <div className="shop-body">
        {saved.map((a) => (
          <label key={a.id} className={`card choice${choice === a.id ? " sel" : ""}`}>
            <input type="radio" name="addressId" value={a.id} checked={choice === a.id} onChange={() => setChoice(a.id)} />
            <span>
              <b>{a.label} · {a.name}</b>
              <span className="p">{addressText(a)}</span>
            </span>
          </label>
        ))}
        {saved.length ? (
          <label className={`card choice${choice === "new" ? " sel" : ""}`}>
            <input type="radio" name="addressId" value="new" checked={choice === "new"} onChange={() => setChoice("new")} />
            <span><b>Add a new address</b></span>
          </label>
        ) : (
          <input type="hidden" name="addressId" value="new" />
        )}
        {choice === "new" ? <AddressFields state={newState} onState={setNewState} /> : null}
        {zone && zone.price !== null ? (
          <div className="zone-card">
            <div>
              <b>{zone.name} delivery</b>
              <span className="mono">{zone.days || "Time to be confirmed"}</span>
            </div>
            <span className="money">{naira(zone.price)}</span>
          </div>
        ) : state ? (
          <p className="form-error">We can’t deliver to {state} yet.</p>
        ) : null}
        <p className="p small">Delivery price is set by state. See <Link href="/delivery">delivery information</Link>.</p>
        {error}
      </div>
      <Footer>
        <button type="submit" className="cta" disabled={busy}>{busy ? "One moment…" : "Continue to payment"}</button>
      </Footer>
    </form>
  );
}

export function EditAddressForm({ order, value }: { order: string; value: Address }) {
  const { run, busy, error } = useShop(editAddress);
  return (
    <form onSubmit={keepForm(run)} className="shop-form">
      <input type="hidden" name="order" value={order} />
      <div className="shop-body">
        <AddressFields value={value} />
        {error}
      </div>
      <Footer>
        <button type="submit" className="cta" disabled={busy}>{busy ? "Saving…" : "Save address"}</button>
      </Footer>
    </form>
  );
}

/* ---------- Paying ---------- */

const HINTS: Record<Method, string> = { card: "Visa, Mastercard, Verve", bank_transfer: "Pay from any Nigerian bank", ussd: "No internet needed" };

function Methods({ value, onChange }: { value: Method; onChange: (m: Method) => void }) {
  return (
    <fieldset className="methods">
      <legend className="h2">Pay with</legend>
      {(Object.keys(METHODS) as Method[]).map((m) => (
        <label key={m} className={`card choice${value === m ? " sel" : ""}`}>
          <input type="radio" name="method" value={m} checked={value === m} onChange={() => onChange(m)} />
          <span><b>{METHODS[m]}</b><span className="mono">{HINTS[m]}</span></span>
        </label>
      ))}
    </fieldset>
  );
}

export function PayForm({ total, needsEmail, ready, children }: { total: number; needsEmail: boolean; ready: boolean; children: React.ReactNode }) {
  const { run, busy, error } = useShop(placeOrder);
  const [method, setMethod] = useState<Method>("card");
  return (
    <form onSubmit={keepForm(run)} className="shop-form">
      <div className="shop-body">
        {children}
        <Methods value={method} onChange={setMethod} />
        {needsEmail ? <label className="shop-field">Email for your receipt<input name="email" type="email" autoComplete="email" required /></label> : null}
        {ready ? null : <p className="form-error">Payments aren’t open yet.</p>}
        {error}
      </div>
      <Footer>
        <button type="submit" className="cta" disabled={busy || !ready}>{busy ? "Opening payment…" : `Pay ${naira(total)}`}</button>
        <p className="mono centre">Secure payment by Paystack</p>
      </Footer>
    </form>
  );
}

export function CodeForm({ applied, problem }: { applied: string; problem: string }) {
  const { run, busy, error } = useShop(applyCode);
  return (
    <form onSubmit={keepForm(run)} className="code-form" key={applied}>
      <input name="code" aria-label="Discount code" placeholder="Discount code" defaultValue={applied} maxLength={40} autoCapitalize="characters" autoComplete="off" />
      <button type="submit" className="text-button" disabled={busy}>{applied ? "Update" : "Apply"}</button>
      {error ?? (problem ? <p className="form-error" role="alert">{problem}</p> : null)}
    </form>
  );
}

export function RetryForm({ order, current }: { order: string; current: Method }) {
  const { run, busy, error } = useShop(payAgain);
  const [method, setMethod] = useState<Method>(current);
  return (
    <form onSubmit={keepForm(run)} className="stack">
      <input type="hidden" name="order" value={order} />
      <Methods value={method} onChange={setMethod} />
      {error}
      <button type="submit" className="cta" disabled={busy}>{busy ? "Opening payment…" : "Try again"}</button>
    </form>
  );
}

export function CancelForm({ order }: { order: string }) {
  const { run, busy, error } = useShop(cancelOrder);
  return (
    <form onSubmit={keepForm(run)} className="stack">
      <input type="hidden" name="order" value={order} />
      {error}
      <button type="submit" className="cta danger-fill" disabled={busy}>{busy ? "Cancelling…" : "Cancel order"}</button>
    </form>
  );
}

export function FindForm() {
  const { run, busy, error } = useShop(findBook);
  return (
    <form onSubmit={keepForm(run)} className="stack">
      <label className="shop-field">Book ID<input name="code" placeholder="NC-7K2M-Q9XD" autoCapitalize="characters" autoComplete="off" spellCheck={false} required /></label>
      {error}
      <button type="submit" className="cta" disabled={busy}>{busy ? "Looking…" : "Find book"}</button>
    </form>
  );
}
