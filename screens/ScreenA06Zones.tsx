import { addZone, updateZones } from "@/app/actions/admin";
import { removeZone } from "@/app/actions/console";
import { AdminForm } from "@/components/admin/forms";
import { Shell } from "@/components/admin/Shell";
import { STATES, type Staff, type Zone } from "@/lib/shop";

// Design: A-06 Delivery zones
export default function ScreenA06Zones({ staff, zones, sample }: { staff: Staff; zones: Zone[]; sample: boolean }) {
  return (
    <Shell screen="s-a-06" active="Delivery zones" staff={staff} title="Delivery zones">
      <p className="p">A zone with no price can’t be delivered to.</p>
      {sample ? <p className="dev-note">These are made-up test prices for development. Save real ones to replace them.</p> : null}
      <AdminForm action={updateZones} className="adm-form wide">
        <div className="wrapbox">
          <table className="tbl">
            <tbody>
              <tr><th>Zone</th><th>States</th><th>Price (₦)</th><th>Delivery time</th></tr>
              {zones.map((z) => (
                <tr key={z.id}>
                  <td>{z.name}</td>
                  <td>{z.states.length ? z.states.join(", ") : "Every other state"}</td>
                  <td><input className="inp" name={`price.${z.id}`} inputMode="numeric" aria-label={`${z.name} price`} defaultValue={z.price ?? ""} style={{ width: "110px", fontFamily: "Space Mono, monospace" }} /></td>
                  <td><input className="inp" name={`days.${z.id}`} aria-label={`${z.name} delivery time`} defaultValue={z.days} placeholder="2–4 working days" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button type="submit" className="btn" style={{ alignSelf: "flex-start" }}>Save</button>
      </AdminForm>
      {zones.some((z) => z.states.length) ? (
        <div className="adm-row">
          {zones.filter((z) => z.states.length).map((z) => (
            <AdminForm key={z.id} action={removeZone} confirmText={`Delete the zone “${z.name}”?`}>
              <input type="hidden" name="zone" value={z.id} />
              <button type="submit" className="btn2">Delete {z.name}</button>
            </AdminForm>
          ))}
        </div>
      ) : null}
      <div className="kpi">
        <h2 className="h2">Add zone</h2>
        <AdminForm action={addZone} className="adm-form wide" clear>
          <div className="adm-row">
            <input className="inp" name="name" aria-label="Zone name" placeholder="Zone name" required />
            <input className="inp" name="price" aria-label="Price in naira" inputMode="numeric" placeholder="Price (₦)" />
            <input className="inp" name="days" aria-label="Delivery time" placeholder="Delivery time" />
          </div>
          <div className="states" role="group" aria-label="States">
            {STATES.map((s) => <label key={s}><input type="checkbox" name="states" value={s} /> {s}</label>)}
          </div>
          <button type="submit" className="btn2" style={{ alignSelf: "flex-start" }}>Add zone</button>
        </AdminForm>
      </div>
    </Shell>
  );
}
