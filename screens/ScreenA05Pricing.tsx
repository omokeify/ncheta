import { updatePrices } from "@/app/actions/admin";
import { AdminForm } from "@/components/admin/forms";
import { Shell } from "@/components/admin/Shell";
import { BANDS, COVERS, SIZES, priceKey, when, type CoverId, type Prices, type SizeId, type Staff } from "@/lib/shop";

type Change = { at: string; by: string; what: string };

// Design: A-05 Pricing
export default function ScreenA05Pricing({ staff, prices, changes, sample }: { staff: Staff; prices: Prices; changes: Change[]; sample: boolean }) {
  return (
    <Shell screen="s-a-05" active="Pricing" staff={staff} title="Pricing">
      <p className="p">Book price in naira by size, cover and page band. Delivery is set under Delivery zones. Prices go live for new orders only. Leave a box empty to stop selling that option.</p>
      {sample ? <p className="dev-note">These are made-up test prices for development. Save real ones to replace them.</p> : null}
      <AdminForm action={updatePrices} className="adm-form wide">
        <div className="wrapbox">
          <table className="tbl">
            <tbody>
              <tr><th>Size</th><th>Cover</th>{BANDS.map((b) => <th key={b.label}>{b.label}</th>)}</tr>
              {(Object.keys(SIZES) as SizeId[]).flatMap((size) =>
                (Object.keys(COVERS) as CoverId[]).map((cover) => (
                  <tr key={size + cover}>
                    <td>{SIZES[size]}</td>
                    <td>{COVERS[cover]}</td>
                    {BANDS.map((band, i) => {
                      const key = priceKey(size, cover, i);
                      return (
                        <td key={key}>
                          <input className="inp" name={key} inputMode="numeric" aria-label={`${SIZES[size]}, ${COVERS[cover]}, ${band.label}`} defaultValue={prices[key] ?? ""} style={{ width: "110px", fontFamily: "Space Mono, monospace" }} />
                        </td>
                      );
                    })}
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
        <button type="submit" className="btn" style={{ alignSelf: "flex-start" }}>Save prices</button>
      </AdminForm>
      {changes.length ? (
        <div className="kpi">
          <h2 className="h2">Change history</h2>
          {changes.map((c) => <p key={c.at} className="p" style={{ fontSize: 14 }}>{when(c.at)} · {c.by} · {c.what}</p>)}
        </div>
      ) : null}
    </Shell>
  );
}
