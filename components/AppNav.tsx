import Link from "next/link";
import { Logo } from "./Logo";

const ITEMS = [
  { label: "Library", href: "/library", d: "M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5" },
  { label: "Books", href: "/books", d: "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11" },
  { label: "Create", href: "/create", d: "M12 5v14M5 12h14" },
  { label: "Cards", href: "/cards", d: "M4 6h16v12H4zM4 10h16" },
  { label: "Account", href: "/account", d: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" },
];

/** Bottom bar on phones, side bar on wide screens. */
export function AppNav({ active }: { active: string }) {
  return (
    <nav className="nav app-nav" aria-label="Main">
      <Link href="/" className="app-nav-logo" aria-label="Ncheta home"><Logo style={{ width: "120px" }} /></Link>
      {ITEMS.map((item) => {
        const create = item.label === "Create";
        const icon = (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={create ? "#000" : "currentColor"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={item.d} />
          </svg>
        );
        return (
          <Link key={item.label} href={item.href} className={active === item.label ? "ni on" : "ni"} aria-label={item.label} aria-current={active === item.label ? "page" : undefined}>
            {create ? <span className="plus">{icon}</span> : icon}
            <span className={create ? "create-label" : undefined}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
