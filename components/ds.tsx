// Ncheta design system, ported from the design's component bundle.
import Link from "next/link";
import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { CopyButton } from "./CopyButton";

const ICON = {
  check: "M5 12.5l4.5 4.5L19 7.5",
  warn: "M12 4l9 16H3zM12 10v4.5M12 17.5v.01",
  copy: "M9 9h10v10H9zM5 15V5h10",
  qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z",
  image: "M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15.5 9.5v.01",
};

export function Icon({ name, size = 20, className }: { name: keyof typeof ICON; size?: number; className?: string }) {
  return (
    <svg className={["nc-icon", className].filter(Boolean).join(" ")} viewBox="0 0 24 24" width={size} height={size} aria-hidden
      fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <path d={ICON[name]} />
    </svg>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: string;
  size?: string;
  full?: boolean;
  href?: string;
};

export function Button({ variant = "primary", size = "md", full, href, className, children, type = "button", ...rest }: ButtonProps) {
  const cls = ["nc-btn", `nc-btn-${variant}`, `nc-btn-${size}`, full && "nc-btn-full", className].filter(Boolean).join(" ");
  if (href) {
    return <Link href={href} className={cls} style={rest.style}>{children}</Link>;
  }
  const todo = type === "button" && !rest.onClick ? { "data-todo": true } : {};
  return <button type={type} className={cls} {...todo} {...rest}>{children}</button>;
}

type TextFieldProps = {
  label: string; id?: string; name?: string; type?: string; placeholder?: string; value?: string;
  prefix?: string; hint?: string; error?: string; style?: CSSProperties;
  inputMode?: "text" | "tel" | "email" | "numeric" | "decimal" | "search" | "url" | "none";
};

export function TextField(p: TextFieldProps) {
  const id = p.id ?? "nc-f-" + p.label.replace(/\W+/g, "-").toLowerCase();
  const msg = p.error ?? p.hint;
  return (
    <div className={p.error ? "nc-field is-error" : "nc-field"} style={p.style}>
      <label className="nc-field-label" htmlFor={id}>{p.label}</label>
      <div className="nc-field-box">
        {p.prefix ? <span className="nc-field-prefix">{p.prefix}</span> : null}
        <input id={id} name={p.name} className="nc-field-input" type={p.type ?? "text"} placeholder={p.placeholder}
          defaultValue={p.value} inputMode={p.inputMode} aria-invalid={!!p.error} aria-describedby={msg ? `${id}-msg` : undefined} />
      </div>
      {msg ? <p id={`${id}-msg`} className="nc-field-msg">{p.error ? <Icon name="warn" size={16} /> : null}{msg}</p> : null}
    </div>
  );
}

export function StatusChip({ tone = "neutral", dot, style, children }: { tone?: string; dot?: boolean; style?: CSSProperties; children?: ReactNode }) {
  return (
    <span className={`nc-chip nc-chip-${tone}`} style={style}>
      {dot ? <span className="nc-chip-dot" aria-hidden /> : null}{children}
    </span>
  );
}

type TileProps = { size?: number; src?: string; alt?: string; tint?: string; selected?: boolean; selectable?: boolean; corners?: boolean; lowQuality?: boolean; style?: CSSProperties };

export function PhotoTile(p: TileProps) {
  const cls = ["nc-tile", p.selected && "is-selected", p.corners && "has-corners"].filter(Boolean).join(" ");
  return (
    <div className={cls} style={{ width: p.size ?? 112, height: p.size ?? 112, ...p.style }}>
      {p.src ? <img src={p.src} alt={p.alt ?? ""} /> : <div className="nc-tile-ph" style={p.tint ? { background: p.tint } : undefined}><Icon name="image" size={24} /></div>}
      {p.lowQuality ? <span className="nc-tile-warn"><Icon name="warn" size={14} />Low quality</span> : null}
      {p.selectable ? <span className="nc-tile-check" aria-hidden>{p.selected ? <Icon name="check" size={16} /> : null}</span> : null}
      {p.corners ? <><i className="nc-corner tl" /><i className="nc-corner tr" /><i className="nc-corner br" /><i className="nc-corner bl" /></> : null}
    </div>
  );
}

export function StorageMeter({ used = 0, total = 5 }: { used?: number; total?: number }) {
  const pct = Math.min(100, Math.round((used / total) * 100));
  const tone = pct >= 100 ? "bad" : pct >= 80 ? "warn" : "ok";
  const msg = pct >= 100 ? "Your library is full" : pct >= 80 ? "Almost full" : "Plenty of room";
  return (
    <div className={`nc-meter nc-meter-${tone}`}>
      <div className="nc-meter-row"><span className="nc-meter-label">Storage</span><span className="nc-meter-value">{used.toFixed(1)} GB of {total} GB</span></div>
      <div className="nc-meter-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Storage used">
        <div className="nc-meter-fill" style={{ width: `${pct}%` }} />
      </div>
      <p className="nc-meter-msg">{tone !== "ok" ? <Icon name="warn" size={14} /> : null}{msg}</p>
    </div>
  );
}

export function BookId({ id = "NC-7K2M-Q9XD", label = "Book ID", meta, copyable = true, style }: { id?: string; label?: string; meta?: string; copyable?: boolean; style?: CSSProperties }) {
  return (
    <div className="nc-bookid" style={style}>
      <span className="nc-bookid-qr" aria-hidden><Icon name="qr" size={22} /></span>
      <span className="nc-bookid-text">
        <span className="nc-bookid-label">{label}</span>
        <span className="nc-bookid-id">{id}</span>
        {meta ? <span className="nc-bookid-meta">{meta}</span> : null}
      </span>
      {copyable ? <CopyButton value={id} /> : null}
    </div>
  );
}

export function ArchFrame({ width = 220, height, src, alt, tint, dot, caption, style }: { width?: number; height?: number; src?: string; alt?: string; tint?: string; dot?: boolean; caption?: string; style?: CSSProperties }) {
  const h = height ?? Math.round(width * 1.3);
  return (
    <figure className="nc-arch" style={{ width, maxWidth: "100%", ...style }}>
      <div className="nc-arch-shape" style={{ width, maxWidth: "100%", height: h }}>
        {src ? <img src={src} alt={alt ?? ""} /> : <div className="nc-arch-ph" style={tint ? { background: tint } : undefined}><Icon name="image" size={28} /></div>}
        {dot ? <span className="nc-arch-dot" aria-hidden /> : null}
      </div>
      {caption ? <figcaption className="nc-arch-cap">{caption}</figcaption> : null}
    </figure>
  );
}
