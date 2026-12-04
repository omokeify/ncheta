import { AppScreen } from "@/components/AppScreen";
import { PayForm } from "@/components/shop/forms";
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
};

// Design: S2-19 Review & pay
export default function ScreenS219ReviewPay(p: ReviewProps) {
  return (
    <AppScreen className="s-s2-19" background="#FFFFFF">
      <Header back="/order/delivery" title="Review & pay" sub="3 of 3 · Payment" />
      <Steps at={3} />
      <PayForm total={p.total} needsEmail={p.needsEmail} ready={p.ready}>
        <div className="card shop-summary">
          <CoverArt cover={p.cover} />
          <div>
            <b>{p.cover.title}</b>
            <p className="mono">{SIZES[p.size]} · {COVERS[p.finish]} · {p.pages} pages</p>
          </div>
        </div>
        <p className="p small">To {p.address.name}, {addressText(p.address)}</p>
        <div className="totals">
          <div className="row"><span className="p">Books × {p.copies}</span><span className="mono-figure">{naira(p.subtotal)}</span></div>
          <div className="row"><span className="p">Delivery · {p.zone}</span><span className="mono-figure">{naira(p.delivery)}</span></div>
          <div className="row total"><span>Total</span><span className="money">{naira(p.total)}</span></div>
        </div>
      </PayForm>
    </AppScreen>
  );
}
