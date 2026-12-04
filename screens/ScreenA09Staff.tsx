import { invite, updateStaff } from "@/app/actions/admin";
import { AdminForm } from "@/components/admin/forms";
import { Shell } from "@/components/admin/Shell";
import { StatusChip } from "@/components/ds";
import { ROLES, type Role, type Staff } from "@/lib/shop";

const MEANS: Record<Role, string> = {
  owner: "Everything, including staff and the activity log",
  operations: "Orders, refunds, printing, sales, prices, discount codes, zones, templates and shared links",
  support: "View orders and customer pages, and add internal notes",
  marketing: "Waitlist and customers, exports, messages and the site announcement",
};

const RoleSelect = ({ value, label }: { value: Role; label: string }) => (
  <select className="inp" name="role" defaultValue={value} aria-label={label}>
    {(Object.keys(ROLES) as Role[]).map((r) => <option key={r} value={r}>{ROLES[r]}</option>)}
  </select>
);

// Design: A-09 Staff & roles
export default function ScreenA09Staff({ staff, team }: { staff: Staff; team: Staff[] }) {
  return (
    <Shell screen="s-a-09" active="Staff & roles" staff={staff} title="Staff & roles">
      <div className="wrapbox">
        <table className="tbl">
          <tbody>
            <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th /></tr>
            {team.map((s) => {
              const me = s.email === staff.email;
              return (
                <tr key={s.email}>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>
                    {me ? ROLES[s.role] : (
                      <AdminForm action={updateStaff} className="adm-row">
                        <input type="hidden" name="email" value={s.email} />
                        <RoleSelect key={s.role} value={s.role} label={`Role of ${s.name}`} />
                        <button type="submit" className="btn2">Save</button>
                      </AdminForm>
                    )}
                  </td>
                  <td>
                    <StatusChip tone={!s.active ? "bad" : s.joined ? "good" : "neutral"}>{!s.active ? "Deactivated" : s.joined ? "Active" : "Invited"}</StatusChip>
                  </td>
                  <td>
                    {me ? "You" : (
                      <AdminForm action={updateStaff} confirmText={s.active ? `Stop ${s.name} from using the console?` : undefined}>
                        <input type="hidden" name="email" value={s.email} />
                        <input type="hidden" name="active" value={s.active ? "no" : "yes"} />
                        <button type="submit" className="btn2">{s.active ? "Deactivate" : "Reactivate"}</button>
                      </AdminForm>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="kpi">
        <h2 className="h2">Add a person</h2>
        <AdminForm action={invite} className="adm-form wide" clear>
          <div className="adm-row">
            <input className="inp" name="name" aria-label="Name" placeholder="Name" required />
            <input className="inp" name="email" type="email" aria-label="Work email" placeholder="Work email" required />
            <RoleSelect value="support" label="Role" />
            <button type="submit" className="btn">Add</button>
          </div>
        </AdminForm>
        {(Object.keys(ROLES) as Role[]).map((r) => <p key={r} className="p" style={{ fontSize: 14 }}><b>{ROLES[r]}:</b> {MEANS[r]}</p>)}
      </div>
    </Shell>
  );
}
