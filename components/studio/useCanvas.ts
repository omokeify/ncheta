"use client";

// What is picked on the page, what is being typed, and every change that can be made to it.

import { type MouseEvent, type PointerEvent, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type Moveable from "react-moveable";
import type { FontId } from "./assets";
import type { Box } from "./Handles";
import { type Book, type Item, type ItemKind, type Page, type Role, type Side, type TextStyle, editPage, holdsWords, newId, newItem } from "./model";
import type { Element } from "./elements";
import type { Picked } from "./Objects";
import { PAGE_W, SPINE_W } from "./PageView";

type Commit = (label: string, change: (b: Book) => Book, merge?: string) => void;

const ROLES: string[] = ["title", "kicker", "spine", "caption", "qr"];
const isRole = (id: string): id is Role => ROLES.includes(id);

/** Where the toolbar sits (in a strip above the pages) and how the picked words are drawn, read from the screen. */
export type Placing = { left: number; top: number; units: number; bold: boolean };

export function useCanvas({ book, index, commit, shown }: { book: Book; index: number; commit: Commit; shown: boolean }) {
  const [picked, setPicked] = useState<Picked | null>(null);
  const [typing, setTyping] = useState(false);
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [placing, setPlacing] = useState<Placing | null>(null);
  const [, setScrolled] = useState(0);
  const board = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const moveable = useRef<Moveable>(null);
  const pressed = useRef({ x: 0, y: 0, already: false });
  /** Each spell of typing is one step in history. */
  const session = useRef(0);

  const page = picked ? book.spreads[index].pages[picked.side] : undefined;
  const item = picked && !isRole(picked.id) ? page?.items?.find((i) => i.key === picked.id) : undefined;
  const role = picked && isRole(picked.id) ? picked.id : undefined;
  const isText = holdsWords(item) || (role !== undefined && role !== "qr");
  const same = (side: Side, id: string) => picked?.side === side && picked.id === id;

  // Find the picked object on the page, keep the handles round it and the toolbar beside it.
  useLayoutEffect(() => {
    const el = picked && shown ? (board.current?.querySelector<HTMLElement>(`[data-obj="${picked.side}:${picked.id}"]`) ?? null) : null;
    if (el !== target) return setTarget(el);
    moveable.current?.updateRect();
    if (!el) return setPlacing((old) => old && null);
    const size = bar.current?.getBoundingClientRect() ?? { width: 0, height: 44 };
    const style = getComputedStyle(el);
    // Docked in the strip above the pages, so that it never lies over what is being edited.
    const area = (board.current!.closest(".canvas") ?? board.current!).getBoundingClientRect();
    const next: Placing = {
      left: Math.round(Math.max(8, Math.min(window.innerWidth - size.width - 8, area.left + area.width / 2 - size.width / 2))),
      // The strip is the canvas’s top margin, 64px of it.
      top: Math.round(area.top - 56),
      units: parseFloat(style.fontSize),
      bold: Number(style.fontWeight) >= 600,
    };
    setPlacing((old) => (old && old.left === next.left && old.top === next.top && old.units === next.units && old.bold === next.bold ? old : next));
  });

  function clear() {
    setPicked(null);
    setTyping(false);
  }

  function pick(side: Side, id: string) {
    setPicked({ side, id });
    setTyping(false);
  }

  const locked = (side: Side, id: string) => !!book.spreads[index].pages[side].items?.find((i) => i.key === id)?.locked;

  function type(side: Side, id: string) {
    if (locked(side, id)) return pick(side, id);
    if (!(same(side, id) && typing)) session.current += 1;
    setPicked({ side, id });
    setTyping(true);
  }

  /* ---------- Pointer ---------- */

  /** Picks an object as the pointer goes down, so that it can be dragged in the same movement. */
  function press(side: Side, id: string, event: PointerEvent<HTMLElement>, onPick: () => void) {
    if (event.button !== 0) return;
    event.stopPropagation();
    // A locked item stays put, so a drag would end off it and count as a click on the page,
    // dropping the selection and its Unlock button. Holding the pointer keeps the click here.
    if (locked(side, id)) event.currentTarget.setPointerCapture(event.pointerId);
    pressed.current ={ x: event.clientX, y: event.clientY, already: same(side, id) };
    if (same(side, id)) return;
    const native = event.nativeEvent;
    const ready = id === "spine" ? undefined : moveable.current?.waitToChangeTarget();
    flushSync(() => {
      pick(side, id);
      onPick();
    });
    let held = true;
    window.addEventListener("pointerup", () => (held = false), { once: true });
    // Started once the press has been handled. Sooner, the drag cancels the browser’s mouseup,
    // which it is waiting for, and the object stays stuck to the pointer.
    ready?.then(() => setTimeout(() => held && moveable.current?.dragStart(native)));
  }

  /** A second click on picked words starts typing, where the click landed. */
  function click(side: Side, id: string, event: MouseEvent<HTMLElement>) {
    const words = id === "spine" || (isRole(id) ? id !== "qr" : holdsWords(book.spreads[index].pages[side].items?.find((i) => i.key === id)));
    const still = Math.hypot(event.clientX - pressed.current.x, event.clientY - pressed.current.y) < 5;
    if (!words || locked(side, id) || !still || (same(side, id) && typing) || (!pressed.current.already && id !== "spine")) return;
    const el = event.currentTarget;
    const { clientX, clientY } = event;
    flushSync(() => type(side, id));
    const at = document.caretPositionFromPoint?.(clientX, clientY);
    if (at && el.contains(at.offsetNode)) window.getSelection()?.collapse(at.offsetNode, at.offset);
  }

  /* ---------- Changes ---------- */

  const onSide = (label: string, side: Side, change: (p: Page) => Page, merge?: string) => commit(label, (b) => editPage(b, index, [side], change), merge);

  function changeItem(side: Side, key: string, change: Partial<Item>, merge?: string, label = "Changed an item") {
    onSide(label, side, (p) => ({ ...p, items: p.items?.map((i) => (i.key === key ? { ...i, ...change } : i)) }), merge && `${merge}-${key}`);
  }

  function add(side: Side, kind: ItemKind, extra: Partial<Item> = {}) {
    const next = newItem(kind, book.spreads[index].pages[side].items?.length ?? 0, extra);
    const names = { text: "a text box", rect: "a rectangle", ellipse: "an ellipse", shape: "a shape", line: "a line", photo: "a photo box", qr: "a QR code", sticker: "a sticker", mark: "a decoration" };
    onSide(`Added ${names[kind]}`, side, (p) => ({ ...p, items: [...(p.items ?? []), next] }));
    if (kind === "text" && !next.text) type(side, next.key);
    else pick(side, next.key);
    return next.key;
  }

  function write(side: Side, id: string, value: string) {
    const merge = `type-${session.current}`;
    if (id === "title" || id === "kicker" || id === "spine") commit("Typed cover text", (b) => ({ ...b, [id]: value }), merge);
    else if (id === "caption") onSide("Typed text", side, (p) => ({ ...p, caption: value }), merge);
    else changeItem(side, id, { text: value }, merge, "Typed text");
  }

  function remove() {
    if (!picked || item?.locked) return;
    const { side, id } = picked;
    if (id === "title" || id === "kicker" || id === "spine") commit("Cleared cover text", (b) => ({ ...b, [id]: "" }));
    else if (id === "caption") onSide("Removed text", side, (p) => ({ ...p, caption: null }));
    else if (id === "qr") onSide("Removed the QR code", side, (p) => ({ ...p, qr: false }));
    else onSide("Removed an item", side, (p) => ({ ...p, items: p.items?.filter((i) => i.key !== id) }));
    clear();
  }

  function duplicate() {
    if (!picked || !item) return;
    const copy = { ...structuredClone(item), key: newId(), x: item.x + 10, y: item.y + 10, locked: undefined };
    onSide("Duplicated an item", picked.side, (p) => ({ ...p, items: [...(p.items ?? []), copy] }));
    pick(picked.side, copy.key);
  }

  /* ---------- Copy and paste ---------- */

  const clipboard = useRef<Item | null>(null);

  function copy() {
    if (!item) return false;
    clipboard.current = structuredClone(item);
    return true;
  }

  /** Puts the copied item on a page, where it was, stepping aside from anything already there. */
  function paste(side: Side) {
    const from = clipboard.current;
    if (!from) return;
    const there = book.spreads[index].pages[side].items ?? [];
    const next: Item = { ...structuredClone(from), key: newId(), locked: undefined };
    while (there.some((i) => i.x === next.x && i.y === next.y)) {
      next.x += 10;
      next.y += 10;
    }
    onSide("Pasted an item", side, (p) => ({ ...p, items: [...(p.items ?? []), next] }));
    pick(side, next.key);
  }

  function setLocked(value: boolean) {
    if (!picked || !item) return;
    setTyping(false);
    changeItem(picked.side, item.key, { locked: value || undefined }, undefined, value ? "Locked an item" : "Unlocked an item");
  }

  /** Puts another element where the picked one is, at about its size and angle. */
  function swap(element: Element, extra: Partial<Item> = element.extra) {
    if (!picked || !item) return;
    const next = newItem(element.kind, 0, extra);
    // Stickers, codes and shaped frames keep their proportions inside the old space.
    const own = next.kind === "sticker" || next.kind === "qr" || (next.kind === "photo" && next.name);
    const fit = Math.min(item.w / next.w, item.h / next.h);
    const w = own ? next.w * fit : item.w;
    const h = next.kind === "line" ? next.h : own ? next.h * fit : item.h;
    const kept: Partial<Item> = { turn: item.turn, opacity: item.opacity };
    // A chosen colour carries over between shapes and lines; a photo between frames.
    const plain = (k: ItemKind) => k === "rect" || k === "ellipse" || k === "shape" || k === "line";
    if (plain(item.kind) && plain(next.kind)) kept.fill = item.fill;
    if (item.kind === "photo" && next.kind === "photo") kept.photo = item.photo;
    const placed: Item = { ...next, ...kept, w, h, x: item.x + (item.w - w) / 2, y: item.y + (item.h - h) / 2 };
    const old = item.key;
    onSide("Replaced an element", picked.side, (p) => ({ ...p, items: p.items?.map((i) => (i.key === old ? placed : i)) }));
    pick(picked.side, placed.key);
  }

  /** Items later in the list are drawn on top. */
  function layer(step: 1 | -1) {
    if (!picked || !item) return;
    onSide("Changed order", picked.side, (p) => {
      const items = [...(p.items ?? [])];
      const from = items.findIndex((i) => i.key === item.key);
      const to = Math.min(items.length - 1, Math.max(0, from + step));
      // Bringing forward a box that sat beneath the page’s words lifts it above them.
      if (step === 1 && items[from].under) items[from] = { ...items[from], under: undefined };
      else if (from === to) return p;
      items.splice(to, 0, ...items.splice(from, 1));
      return { ...p, items };
    });
  }

  const box: Box = item
    ? { x: item.x, y: item.y, w: item.w, h: item.h, turn: item.turn }
    : { w: 0, h: 0, ...(role ? (page?.moves?.[role] ?? { x: 0, y: 0, turn: 0 }) : { x: 0, y: 0, turn: 0 }) };

  /** An item let go with its middle over the facing page moves to that page. */
  function cross(next: Box) {
    if (!picked || !item) return false;
    const gap = index === 0 ? SPINE_W : 0;
    const offset = PAGE_W + gap;
    const middle = (picked.side ? offset : 0) + next.x + next.w / 2;
    const side: Side = middle > PAGE_W + gap / 2 ? 1 : 0;
    if (side === picked.side) return false;
    const there: Item = { ...item, ...next, x: next.x + (side ? -offset : offset), fromLayout: undefined };
    commit("Moved to the facing page", (b) =>
      editPage(editPage(b, index, [picked.side], (p) => ({ ...p, items: p.items?.filter((i) => i.key !== item.key) })), index, [side], (p) => ({ ...p, items: [...(p.items ?? []), there] })),
    );
    pick(side, item.key);
    return true;
  }

  function place(next: Box, merge?: string) {
    if (!picked || item?.locked) return;
    if (!merge && cross(next)) return;
    if (item) changeItem(picked.side, item.key, next, merge, "Moved an item");
    else if (role) onSide("Moved", picked.side, (p) => ({ ...p, moves: { ...p.moves, [role]: { x: next.x, y: next.y, turn: next.turn } } }), merge && `${merge}-${role}`);
  }

  const movedRole = role && page?.moves?.[role] ? role : undefined;

  function reset() {
    if (!picked || !movedRole) return;
    onSide("Put back", picked.side, (p) => ({ ...p, moves: { ...p.moves, [movedRole]: undefined } }));
    // The handles read the element's style, which Moveable may have written to directly.
    if (target) target.style.transform = "";
  }

  /* ---------- Lettering ---------- */

  // The spine belongs to the whole cover, so its lettering is kept with the front.
  const style: TextStyle = (item ? item.style : role === "caption" ? page?.text : role ? page?.styles?.[role] : undefined) ?? {};
  const font: FontId | undefined = role === "title" ? book.font : style.font;

  function setStyle(change: TextStyle) {
    if (!picked) return;
    const next = { ...style, ...change };
    const merge = "colour" in change ? `ink-${picked.id}` : undefined;
    if (item) changeItem(picked.side, item.key, { style: next }, merge, "Changed lettering");
    else if (role === "caption") onSide("Changed lettering", picked.side, (p) => ({ ...p, text: next }), merge);
    else if (role) onSide("Changed lettering", picked.side, (p) => ({ ...p, styles: { ...p.styles, [role]: next } }), merge);
  }

  function setFont(next: FontId | undefined) {
    if (role === "title") commit("Changed lettering", (b) => ({ ...b, font: next }));
    else setStyle({ font: next });
  }

  /** Gives every caption, or every text box, the lettering of this one. */
  const styleAll =
    item?.kind === "text" || role === "caption"
      ? () =>
          commit("Styled all text alike", (b) => ({
            ...b,
            spreads: b.spreads.map((s) => ({
              ...s,
              pages: s.pages.map((p) => (role ? { ...p, text: style } : { ...p, items: p.items?.map((i) => (i.kind === "text" ? { ...i, style } : i)) })) as typeof s.pages,
            })),
          }))
      : undefined;

  return {
    picked, typing, target, busy, setBusy, placing, board, bar, moveable, item, role, isText, box, style, font,
    movedRole, swap, copy, paste, setLocked, clear, pick, type, press, click, write, stopTyping: () => setTyping(false), add, changeItem, remove, duplicate, layer, place, reset, setStyle, setFont, styleAll,
    scrolled: () => setScrolled((n) => n + 1),
  };
}
