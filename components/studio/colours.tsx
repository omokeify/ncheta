"use client";

// Choosing colours: the one picker used everywhere, artwork redrawn in chosen colours,
// and the check that keeps a recoloured QR code scannable.

import { type CSSProperties, createContext, useContext, useEffect, useState } from "react";
import { BACKGROUNDS } from "./model";

export const PRESETS = [...new Set(["#000000", "#FFFFFF", ...BACKGROUNDS])];

/** Colours already used in the open book, so that they can be matched. */
export const BookColours = createContext<string[]>([]);

/** "#abc", "abc" or "aabbcc" as "#AABBCC"; nothing for anything else. */
function parseHex(typed: string) {
  const raw = typed.trim().replace(/^#/, "");
  const full = raw.length === 3 ? [...raw].map((c) => c + c).join("") : raw;
  return /^[0-9a-f]{6}$/i.test(full) ? `#${full.toUpperCase()}` : undefined;
}

type PickerProps = {
  label: string;
  value: string | undefined;
  /** `merge` is given while a colour is being dragged about, so that it is one step in history. */
  onChange: (colour: string, merge?: string) => void;
  /** Offers the design's own colour again. */
  onClear?: () => void;
  /** Why a colour can't be used, if it can't. */
  refuse?: (colour: string) => string | undefined;
};

export function ColourPicker({ label, value, onChange, onClear, refuse }: PickerProps) {
  const used = useContext(BookColours);
  const [typed, setTyped] = useState<string | null>(null);
  const [refused, setRefused] = useState("");
  const current = value ? parseHex(value) : undefined;

  function take(colour: string, merge?: string) {
    const why = refuse?.(colour);
    setRefused(why ?? "");
    if (!why) onChange(colour, merge);
  }

  const swatches = (colours: string[], title: string) => (
    <div className="cp-swatches" role="group" aria-label={title}>
      {colours.map((c) => (
        <button key={c} type="button" title={c} aria-label={`${label} ${c}`} aria-pressed={current === c} style={{ background: c }} onClick={() => take(c)} />
      ))}
    </div>
  );

  return (
    <div className="cp">
      <div className="cp-own">
        <input type="color" aria-label={`${label}: any colour`} value={current ?? "#000000"} onChange={(e) => take(e.target.value.toUpperCase(), "own-colour")} />
        <input
          type="text"
          className="mono"
          aria-label={`${label}: colour code`}
          placeholder="#RRGGBB"
          maxLength={7}
          spellCheck={false}
          value={typed ?? current ?? ""}
          onChange={(e) => {
            setTyped(e.target.value);
            // Short codes wait for Enter, or they would be taken half-typed.
            const colour = e.target.value.replace(/^#/, "").length === 6 ? parseHex(e.target.value) : undefined;
            if (colour) take(colour);
          }}
          onKeyDown={(e) => {
            if (e.key !== "Enter" || typed === null) return;
            const colour = parseHex(typed);
            if (colour) take(colour);
            setTyped(null);
          }}
          onBlur={() => setTyped(null)}
        />
        {onClear ? (
          <button type="button" className="link" disabled={!value} onClick={onClear}>
            Original
          </button>
        ) : null}
      </div>
      {refused ? (
        <p className="cp-refused" role="alert">
          {refused}
        </p>
      ) : null}
      {used.length ? (
        <>
          <p className="cp-title">In this book</p>
          {swatches(used, "Colours in this book")}
        </>
      ) : null}
      <p className="cp-title">Colours</p>
      {swatches(PRESETS, "Preset colours")}
    </div>
  );
}

/* ---------- QR codes ---------- */

function luminance(colour: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(colour.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Phones need a code that is clearly darker than what it sits on. */
export const scans = (ink: string, back: string) => (luminance(back) + 0.05) / (luminance(ink) + 0.05) >= 4;

/* ---------- Recolouring artwork ---------- */

/** Chosen colours, keyed by the colour the artwork was drawn with. */
export type Recolour = Record<string, string>;

const PAINT = /(fill|stroke|stop-color)="(#[0-9a-fA-F]{3,8})"/g;

const files = new Map<string, string>();

function useSvg(src: string | undefined) {
  const [, setLoaded] = useState("");
  useEffect(() => {
    if (!src || files.has(src)) return setLoaded(src ?? "");
    let live = true;
    fetch(src)
      .then((response) => (response.ok ? response.text() : Promise.reject()))
      .then((text) => {
        files.set(src, text);
        if (live) setLoaded(src);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [src]);
  return src ? files.get(src) : undefined;
}

/** The colours a piece of artwork is drawn in, in the order they first appear. */
export function usePalette(src: string | undefined) {
  const svg = useSvg(src);
  return svg ? [...new Set([...svg.matchAll(PAINT)].map((m) => m[2].toLowerCase()))] : [];
}

/** An SVG file shown in the chosen colours. */
export function Artwork({ src, colours, style }: { src: string; colours: Recolour | undefined; style?: CSSProperties }) {
  const changed = colours && Object.keys(colours).length;
  const svg = useSvg(changed ? src : undefined);
  const shown = changed && svg ? `data:image/svg+xml,${encodeURIComponent(svg.replace(PAINT, (all, what, c) => (colours[c.toLowerCase()] ? `${what}="${colours[c.toLowerCase()]}"` : all)))}` : src;
  return <img src={shown} alt="" draggable={false} style={style} />;
}

/** Every colour of the artwork moved to one hue, each keeping how light or dark it was. */
export function tint(palette: string[], to: string): Recolour {
  const rgb = (c: string) => {
    const hex = c.length === 4 ? `#${[...c.slice(1)].map((x) => x + x).join("")}` : c;
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  };
  const light = (v: number[]) => (v[0] * 0.299 + v[1] * 0.587 + v[2] * 0.114) / 255;
  const target = rgb(to);
  const levels = palette.map((c) => light(rgb(c)));
  const middle = levels.reduce((a, b) => a + b, 0) / (levels.length || 1);
  return Object.fromEntries(
    palette.map((c, i) => {
      const shift = levels[i] - middle;
      const mixed = target.map((v) => Math.round(shift > 0 ? v + (255 - v) * Math.min(0.9, shift * 1.6) : v * (1 + Math.max(-0.75, shift * 1.4))));
      return [c, `#${mixed.map((v) => v.toString(16).padStart(2, "0")).join("")}`.toUpperCase()];
    }),
  );
}
