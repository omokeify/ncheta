// Who may use the team console. Staff log in with an emailed code, like customers, and must be on this list.
import "server-only";
import { redirect } from "next/navigation";
import { can, type Permission, type Role, type Staff } from "@/lib/shop";
import { UserError, localAllowed, supabaseConfig } from "../config";
import { currentUser } from "../data";
import { store } from "./store";

const firstOwner = process.env.NCHETA_OWNER_EMAIL?.trim().toLowerCase() || null;

export const staffList = async () => (await store().list<Staff>("staff")).sort((a, b) => a.name.localeCompare(b.name));

/** The staff record this email may log in as, if any. */
export async function staffFor(email: string): Promise<Staff | null> {
  const key = email.trim().toLowerCase();
  const record = await store().get<Staff>("staff", key);
  if (record) return record.active ? record : null;
  const bootstrap = key === firstOwner || (!firstOwner && !supabaseConfig && localAllowed && !(await staffList()).length);
  return bootstrap ? { email: key, name: key.split("@")[0], role: "owner", active: true, joined: false } : null;
}

export async function currentStaff() {
  const user = await currentUser();
  return user?.email ? staffFor(user.email) : null;
}

export async function recordLogin(staff: Staff) {
  await store().update<Staff>("staff", staff.email, (s) => (s ? { ...s, joined: true } : { ...staff, joined: true }));
}

/** For admin pages. */
export async function requireStaff(permission?: Permission) {
  const staff = await currentStaff();
  if (!staff) redirect("/admin/login");
  if (permission && !can(staff.role, permission)) redirect("/admin?denied=1");
  return staff;
}

/** For admin actions and downloads. */
export async function requireStaffFor(permission: Permission) {
  const staff = await currentStaff();
  if (!staff || !can(staff.role, permission)) throw new UserError("Your role doesn’t allow that.", 403);
  return staff;
}

export async function inviteStaff(email: string, name: string, role: Role) {
  const key = email.trim().toLowerCase();
  await store().update<Staff>("staff", key, (s) => ({ email: key, name, role, active: true, joined: s?.joined ?? false }));
}

export async function changeStaff(by: Staff, email: string, patch: Partial<Pick<Staff, "role" | "active">>) {
  if (email === by.email) throw new UserError("Ask another owner to change your own access.");
  const saved = await store().update<Staff>("staff", email, (s) => s && { ...s, ...patch });
  if (!saved) throw new UserError("That person isn’t on the list.", 404);
}
