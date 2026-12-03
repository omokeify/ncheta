// Mark is the design's own path. The wordmark is set in Space Grotesk;
// replace with the official logo SVG files when they are added to /public.
import type { CSSProperties } from "react";

const TONES = { ink: "#000000", lime: "#B2FA63", forest: "#243838" };

export function Logo({ tone = "ink", tagline, mark, style }: { tone?: keyof typeof TONES; tagline?: boolean; mark?: boolean; style?: CSSProperties }) {
  const color = TONES[tone];
  const width = typeof style?.width === "string" ? parseInt(style.width, 10) : 120;
  const size = width / 4.1;
  const arch = (
    <svg viewBox="13 0 38 64" height={mark ? "100%" : size * 0.86} aria-hidden>
      {mark ? (
        <>
          <path fill="#243838" d="M13 64V19a19 19 0 0 1 38 0v45z" />
          <circle fill="#FF7833" cx="32" cy="31" r="8.5" />
        </>
      ) : (
        <path fill={color} fillRule="evenodd" d="M13 64V19a19 19 0 0 1 38 0v45zM32 22.5a8.5 8.5 0 1 0 0.001 0z" />
      )}
    </svg>
  );
  if (mark) return <span role="img" aria-label="Ncheta" style={{ display: "inline-block", ...style }}>{arch}</span>;
  return (
    <span role="img" aria-label="Ncheta" style={{ display: "inline-flex", flexDirection: "column", color, ...style, width: "auto", height: "auto" }}>
      <span style={{ display: "flex", alignItems: "flex-end", gap: size * 0.18 }}>
        {arch}
        <span style={{ font: `700 ${size}px/0.9 'Space Grotesk', system-ui, sans-serif`, letterSpacing: "-0.04em" }}>ncheta</span>
      </span>
      {tagline ? <span style={{ font: `400 ${size * 0.29}px 'Space Mono', monospace`, letterSpacing: "0.14em", marginTop: 6 }}>MEMORY, REMEMBRANCE</span> : null}
    </span>
  );
}
