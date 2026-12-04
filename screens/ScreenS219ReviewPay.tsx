import { AppScreen } from "@/components/AppScreen";
import { CodeForm, PayForm } from "@/components/shop/forms";
import { CoverArt, Header, Steps, type Cover } from "@/components/shop/parts";
import { COVERS, SIZES, addressText, naira, type Address, type CoverId, type SizeId } from "@/lib/shop";

export type ReviewProps = {
  cover: Cover;
  size: SizeId;
  finish: CoverId;
  copies: number;
  pages: number;
  subtotal: number;
  delivery: number;
  total: number;
  zone: string;
  address: Address;
  needsEmail: boolean;
  ready: boolean;
  discount: { code: string; off: number } | null;
  codeProblem: string;
};

// Design: S2-19 Review & pay
export default function ScreenS219ReviewPay(p: ReviewProps) {
  return (
    <AppScreen className="s-s2-19" background="#FFFFFF">
      <Header back="/order/delivery" title="Review & pay" sub="3 of 3 · Payment" />
      <Steps at={3} />
      {/* Its own form, so it can't sit inside the payment form. */}
      <CodeForm applied={p.discount?.code ?? ""} problem={p.codeProblem} />
      <PayForm total={p.total} needsEmail={p.needsEmail} ready={p.ready}>
        <div className="card shop-summary">
          <CoverArt cover={p.cover} />
          <div>
            <b>{p.cover.title}</b>
            <p className="mono">{SIZES[p.size]} · {COVERS[p.finish]} · {p.pages} pages</p>
          </div>
        </div>
        <input type="hidden" name="code" value={p.discount?.code ?? ""} />
        <p className="p small">To {p.address.name}, {addressText(p.address)}</p>
        <div className="totals">
          <div className="row"><span className="p">Books × {p.copies}</span><span className="mono-figure">{naira(p.subtotal)}</span></div>
          {p.discount ? <div className="row"><span className="p">Code {p.discount.code}</span><span className="mono-figure">−{naira(p.discount.off)}</span></div> : null}
          <div className="row"><span className="p">Delivery · {p.zone}</span><span className="mono-figure">{naira(p.delivery)}</span></div>
          <div className="row total"><span>Total</span><span className="money">{naira(p.total)}</span></div>
        </div>
      </PayForm>
    </AppScreen>
  );
}
