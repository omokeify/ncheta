"use client";

// The bar that floats beside whatever is picked on the page.

import { type CSSProperties, type Ref, useEffect, useRef, useState } from "react";
import { FONTS, FONT_GROUPS, type FontId, stickerSrc } from "./assets";
import { ColourPicker, type Recolour, tint, usePalette } from "./colours";
import { Icon, type IconName } from "./icons";
import { MOTIONS, POINTS_PER_UNIT, motionOf, type MotionId, type TextStyle } from "./model";

const SIZES = [8, 10, 12, 14, 16, 18, 24, 30, 36, 48, 60, 72, 96, 120];
const ALIGNS = [
  { id: "left", icon: "alignLeft", name: "Align left" },
  { id: "center", icon: "alignCenter", name: "Align centre" },
  { id: "right", icon: "alignRight", name: "Align right" },
] as const;

export type ColourButton = { label: string; value: string | undefined; onChange: (colour: string, merge?: string) => void; onClear?: () => void; refuse?: (colour: string) => string | undefined };

export type ToolbarProps = {
  ref: Ref<HTMLDivElement>;
  style: CSSProperties;
  /** Words being edited, with the size and boldness they are drawn at now. */
  text?: { style: TextStyle; font: FontId | undefined; units: number; bold: boolean; onStyle: (change: TextStyle) => void; onFont: (font: FontId | undefined) => void; onAll?: () => void };
  /** The colours of the picked thing, other than its words. */
  colours?: ColourButton[];
  sticker?: { name: string; colours: Recolour | undefined; onColours: (colours: Recolour | undefined, merge?: string) => void };
  opacity?: { value: number; onChange: (value: number) => void };
  onReplace?: () => void;
  motion?: { play: () => void; value: MotionId | undefined; onChange: (value: MotionId | undefined) => void };
  flip?: { x: boolean; y: boolean; onFlip: (axis: "x" | "y") => void };
  cutOut?: { busy: boolean; run: () => void };
  onForward?: () => void;
  onBackward?: () => void;
  onDuplicate?: () => void;
  onReset?: () => void;
  onDelete?: () => void;
  /** Lines the picked item up with the page. */
  onAlign?: (to: AlignTo) => void;
  locked?: boolean;
  onLock?: (locked: boolean) => void;
};

export type AlignTo = "left" | "centre" | "right" | "top" | "middle" | "bottom";

const POSITIONS: { to: AlignTo; name: string }[] = [
  { to: "left", name: "Left" },
  { to: "centre", name: "Centre" },
  { to: "right", name: "Right" },
  { to: "top", name: "Top" },
  { to: "middle", name: "Middle" },
  { to: "bottom", name: "Bottom" },
];

function Position({ onAlign }: { onAlign: (to: AlignTo) => void }) {
  const { open, setOpen, ref } = usePopover();
  return (
    <span className="ft-colour" ref={ref}>
      <button type="button" className="ft" title="Position on page" aria-label="Position on page" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name="position" size={18} />
      </button>
      {open ? (
        <span className="ft-pop ft-positions">
          <b>Position on page</b>
          <span className="ft-align">
            {POSITIONS.map((p) => (
              <button key={p.to} type="button" className="schip" onClick={() => onAlign(p.to)}>
                {p.name}
              </button>
            ))}
          </span>
        </span>
      ) : null}
    </span>
  );
}

function Tool({ icon, name, onClick, pressed, danger }: { icon: IconName; name: string; onClick: () => void; pressed?: boolean; danger?: boolean }) {
  return (
    <button type="button" className={danger ? "ft danger" : "ft"} title={name} aria-label={name} aria-pressed={pressed} onClick={onClick}>
      <Icon name={icon} size={18} />
    </button>
  );
}

/** A drop-down that closes on a press anywhere else, so that it never stays over the page. */
function usePopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => !ref.current?.contains(event.target as Node) && setOpen(false);
    window.addEventListener("pointerdown", outside, true);
    return () => window.removeEventListener("pointerdown", outside, true);
  }, [open]);
  return { open, setOpen, ref };
}

function Colour({ label, value, onChange, onClear, refuse }: ColourButton) {
  const { open, setOpen, ref } = usePopover();
  return (
    <span className="ft-colour" ref={ref}>
      <button type="button" className="ft" title={label} aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)}>
        <i className={value ? "dot" : "dot auto"} style={{ background: value }} />
      </button>
      {open ? (
        <span className="ft-pop">
          <b>{label}</b>
          <ColourPicker
            label={label}
            value={value}
            // A picked colour closes the box. The colour wheel (which merges its steps) stays open.
            onChange={(colour, merge) => {
              onChange(colour, merge);
              if (!merge) setOpen(false);
            }}
            onClear={onClear}
            refuse={refuse}
          />
        </span>
      ) : null}
    </span>
  );
}

/** A sticker is drawn in several colours: change one of them, or all at once. */
function StickerColours({ name, colours, onColours }: NonNullable<ToolbarProps["sticker"]>) {
  const palette = usePalette(stickerSrc(name));
  const { open, setOpen, ref } = usePopover();
  const [part, setPart] = useState("all");
  const [whole, setWhole] = useState<string>();
  const shown = (c: string) => colours?.[c] ?? c;
  return (
    <span className="ft-colour" ref={ref}>
      <button type="button" className="ft all" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="dots">
          {palette.slice(0, 4).map((c) => (
            <i key={c} className="dot" style={{ background: shown(c) }} />
          ))}
        </span>
        Colours
      </button>
      {open ? (
        <span className="ft-pop">
          <b>Choose a part, then its colour</b>
          <span className="cp-parts">
            <button type="button" className="schip" aria-pressed={part === "all"} onClick={() => setPart("all")}>
              Whole sticker
            </button>
            {palette.map((c, i) => (
              <button key={c} type="button" className="cp-part" aria-label={`Part ${i + 1}`} aria-pressed={part === c} style={{ background: shown(c) }} onClick={() => setPart(c)} />
            ))}
          </span>
          <ColourPicker
            key={part}
            label={part === "all" ? "Whole sticker" : "Sticker part"}
            value={part === "all" ? whole : shown(part)}
            onChange={(colour, merge) => {
              if (part !== "all") return onColours({ ...colours, [part]: colour }, merge);
              setWhole(colour);
              onColours(tint(palette, colour), merge);
            }}
          />
          <button type="button" className="link" disabled={!colours} onClick={() => onColours(undefined)}>
            Original colours
          </button>
        </span>
      ) : null}
    </span>
  );
}

export function Toolbar({ ref, style, text, colours, sticker, opacity, motion, onReplace, flip, cutOut, onForward, onBackward, onDuplicate, onReset, onDelete, onAlign, locked, onLock }: ToolbarProps) {
  const points = text ? Math.round(text.units * POINTS_PER_UNIT) : 0;
  const sizes = SIZES.includes(points) ? SIZES : [...SIZES, points].sort((a, b) => a - b);
  // A locked item offers only to be unlocked or copied.
  if (locked)
    return (
      <div ref={ref} className="floatbar" role="toolbar" aria-label="Edit selection" style={style}>
        <button type="button" className="ft all" onClick={() => onLock?.(false)}>
          <Icon name="lock" size={18} />
          Unlock
        </button>
        {onDuplicate ? <Tool icon="duplicate" name="Duplicate" onClick={onDuplicate} /> : null}
      </div>
    );
  return (
    <div
      ref={ref}
      className="floatbar"
      role="toolbar"
      aria-label="Edit selection"
      style={style}
      // Pressing a button must not take the caret out of the words being typed.
      onPointerDown={(e) => !(e.target as HTMLElement).closest("select, input") && e.preventDefault()}
    >
      {text ? (
        <>
          <select aria-label="Font" value={text.font ?? ""} onChange={(e) => text.onFont((e.target.value || undefined) as FontId | undefined)}>
            <option value="">Design’s font</option>
            {FONT_GROUPS.map((group) => (
              <optgroup key={group} label={group}>
                {(Object.keys(FONTS) as FontId[])
                  .filter((id) => FONTS[id].group === group)
                  .map((id) => (
                    <option key={id} value={id} style={{ fontFamily: FONTS[id].family }}>
                      {FONTS[id].name}
                      {FONTS[id].noMarks ? " (no ọ ṣ marks)" : ""}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <select aria-label="Size in points" value={points} onChange={(e) => text.onStyle({ px: +e.target.value / POINTS_PER_UNIT })}>
            {sizes.map((n) => (
              <option key={n} value={n}>
                {n} pt
              </option>
            ))}
          </select>
          <Colour label="Text colour" value={text.style.colour} onChange={(colour) => text.onStyle({ colour })} onClear={() => text.onStyle({ colour: undefined })} />
          <button type="button" className="ft glyph" aria-label="Bold" aria-pressed={text.bold} onClick={() => text.onStyle({ bold: !text.bold })}>
            <b>B</b>
          </button>
          <button type="button" className="ft glyph" aria-label="Italic" aria-pressed={!!text.style.italic} onClick={() => text.onStyle({ italic: !text.style.italic })}>
            <i>I</i>
          </button>
          <button type="button" className="ft glyph" aria-label="Underline" aria-pressed={!!text.style.underline} onClick={() => text.onStyle({ underline: !text.style.underline })}>
            <u>U</u>
          </button>
          {ALIGNS.map((a) => (
            <Tool key={a.id} icon={a.icon} name={a.name} pressed={text.style.align === a.id} onClick={() => text.onStyle({ align: a.id })} />
          ))}
        </>
      ) : null}
      {colours?.map((c) => <Colour key={c.label} {...c} />)}
      {sticker ? <StickerColours {...sticker} /> : null}
      {opacity ? (
        <label className="ft-range">
          See-through
          <input type="range" min={0} max={0.9} step={0.05} value={1 - opacity.value} onChange={(e) => opacity.onChange(1 - +e.target.value)} />
        </label>
      ) : null}
      {motion ? (
        <label className="ft-range">
          Motion
          <select value={motion.value ?? ""} onChange={(e) => motion.onChange(motionOf(e.target.value))} aria-label="Motion in the online copy">
            <option value="">None</option>
            {MOTIONS.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          {motion.value ? <button type="button" className="ft all" onClick={motion.play}>Play</button> : null}
        </label>
      ) : null}
      {onReplace ? (
        <button type="button" className="ft all" onClick={onReplace}>
          Replace
        </button>
      ) : null}
      {flip ? (
        <>
          <button type="button" className="ft all" aria-pressed={flip.x} onClick={() => flip.onFlip("x")}>
            Flip ↔
          </button>
          <button type="button" className="ft all" aria-pressed={flip.y} onClick={() => flip.onFlip("y")}>
            Flip ↕
          </button>
        </>
      ) : null}
      {cutOut ? (
        <button type="button" className="ft all" disabled={cutOut.busy} onClick={cutOut.run}>
          {cutOut.busy ? "Removing…" : "Remove background"}
        </button>
      ) : null}
      {text || colours?.length || sticker || opacity || motion || onReplace || flip ? <span className="ft-line" /> : null}
      {onForward ? <Tool icon="forward" name="Bring forward" onClick={onForward} /> : null}
      {onBackward ? <Tool icon="backward" name="Send backward" onClick={onBackward} /> : null}
      {onDuplicate ? <Tool icon="duplicate" name="Duplicate" onClick={onDuplicate} /> : null}
      {onAlign ? <Position onAlign={onAlign} /> : null}
      {onLock ? <Tool icon="unlock" name="Lock" onClick={() => onLock(true)} /> : null}
      {onReset ? <Tool icon="reset" name="Put back where the design had it" onClick={onReset} /> : null}
      {onDelete ? <Tool icon="trash" name="Delete" danger onClick={onDelete} /> : null}
      {text?.onAll ? (
        <button type="button" className="ft all" onClick={text.onAll}>
          Style all like this
        </button>
      ) : null}
    </div>
  );
}
