import Link from "next/link";
import { staffSignOut } from "@/app/actions/admin";
import { ROLES, can, type Permission, type Staff } from "@/lib/shop";
import { Logo } from "./Logo";

const ITEMS = [
  ["Dashboard", "/admin", "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z"],
  ["Orders", "/admin/orders", "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"],
  ["Pricing", "/admin/pricing", "M3 12l9-9h9v9l-9 9z"],
  ["Discount codes", "/admin/discounts", "M5 19L19 5M7 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"],
  ["Delivery zones", "/admin/zones", "M9 4l6 2 6-2v16l-6 2-6-2-6 2V6zM9 4v16M15 6v16"],
  ["Templates", "/admin/templates", "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"],
  ["Waitlist & customers", "/admin/customers", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"],
  ["Messages", "/admin/messages", "M4 5h16v12H9l-5 4zM8 9h8M8 13h5"],
  ["Shared links", "/admin/shared", "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"],
  ["Staff & roles", "/admin/staff", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"],
  ["Activity", "/admin/activity", "M12 8v4l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],
];

function Icon({ d, size = 20 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const NEEDS: Record<string, Permission> = {
  Orders: "orders.view", Pricing: "pricing", "Delivery zones": "pricing", Templates: "pricing", "Waitlist & customers": "customers", Messages: "customers", "Staff & roles": "staff",
  "Discount codes": "pricing", "Shared links": "orders.update", Activity: "staff",
};

export function AdminNav({ active, staff }: { active: string; staff: Staff }) {
  return (
    <nav className="side" aria-label="Admin">
      <div style={{ padding: "0 8px 20px" }}>
        <Logo tone="lime" style={{ width: "112px" }} />
        <p className="mono" style={{ margin: "8px 0 0", color: "#C3CCC6" }}>Team console</p>
      </div>
      {ITEMS.filter(([label]) => !NEEDS[label] || can(staff.role, NEEDS[label])).map(([label, href, d]) => (
        <Link key={href} href={href} className={active === label ? "si on" : "si"} aria-current={active === label ? "page" : undefined}>
          <Icon d={d} />{label}
        </Link>
      ))}
      <div style={{ marginTop: "auto", padding: 12, borderTop: "1px solid #3A5050" }}>
        <p style={{ margin: 0, fontWeight: 700 }}>{staff.name}</p>
        <p className="mono" style={{ margin: "2px 0 0", color: "#C3CCC6" }}>{ROLES[staff.role]}</p>
        <form action={staffSignOut}>
          <button type="submit" className="si adm-logout">
            <Icon size={18} d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" />Log out
          </button>
        </form>
      </div>
    </nav>
  );
}
