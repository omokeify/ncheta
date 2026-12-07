// Changes both designers make to the picked thing and the open page.
import type { AlignTo, ColourButton } from "./Toolbar";
import type { ColourPart } from "./Panels";
import { SAFE, extent } from "./checks";
import { scans } from "./colours";
import { type Element, EDGES } from "./elements";
import type { Box } from "./Handles";
import { PAGE_H, PAGE_W } from "./PageView";
import { templateById, type GraphicId, type Item, type Page, type TemplateId, LAYOUTS, isDark, markItem } from "./model";

type Change<T> = (label: string, change: (old: T) => T, merge?: string) => void;

/** The colour buttons for whatever is picked, apart from its words. `merge` keys are for undo. */
export function pickedColours(page: Page, id: string, item: Item | undefined, onPage: Change<Page>, changeItem: (change: Partial<Item>, merge?: string) => void): ColourButton[] {
  const unscannable = "Too faint to scan. The code must be much darker than its background.";
  const code = (ink: string | undefined, back: string | undefined, set: (change: { ink?: string; back?: string }, merge?: string) => void): ColourButton[] => [
    { label: "Code colour", value: ink ?? "#000000", onChange: (c, merge) => set({ ink: c }, merge), onClear: () => set({ ink: undefined, back: undefined }), refuse: (c) => (scans(c, back ?? "#FFFFFF") ? undefined : unscannable) },
    { label: "Code background", value: back ?? "#FFFFFF", onChange: (c, merge) => set({ back: c }, merge), onClear: () => set({ ink: undefined, back: undefined }), refuse: (c) => (scans(ink ?? "#000000", c) ? undefined : unscannable) },
  ];
  if (id === "qr") {
    return code(page.qrColours?.ink, page.qrColours?.back, (change, merge) => onPage("Changed a colour", (old) => ({ ...old, qrColours: { ...old.qrColours, ...change } }), merge && `${merge}-qr`));
  }
  if (!item) return [];
  const set = (change: Partial<Item>, merge?: string) => changeItem(change, merge && `${merge}-${Object.keys(change)[0]}`);
  const fill = (label: string, fallback?: string): ColourButton => ({ label, value: item.fill ?? fallback, onChange: (c, merge) => set({ fill: c }, merge) });
  const back = (label: string): ColourButton => ({ label, value: item.back, onChange: (c, merge) => set({ back: c }, merge) });
  if (item.kind === "rect" || item.kind === "ellipse" || item.kind === "shape") return [fill("Shape colour")];
  if (item.kind === "line") return [fill("Line colour")];
  if (item.kind === "qr") return code(item.fill, item.back, (change, merge) => set({ ...("ink" in change ? { fill: change.ink } : {}), ...("back" in change ? { back: change.back } : {}) }, merge));
  if (item.kind === "photo" && item.edge && item.edge in EDGES) {
    const drawn = { white: "#FFFFFF", polaroid: "#FFFFFF", gold: "#C99A2E", double: "#243838", shadow: "#000000", tape: "#F6D77A", film: "#111111", corners: "#243838", mat: "#FFFFFF", soft: "#FFFFFF" }[item.edge as keyof typeof EDGES];
    return [{ ...fill("Border colour", drawn), onClear: () => set({ fill: undefined }) }];
  }
  if (item.kind !== "mark") return [];
  if (item.name === "word") return [fill("Border colour"), back("Background colour")];
  if (item.name === "uli")
    return [["Dot colour", "#FF7833"], ["Arch colour", "#000000"], ["Bars colour", "#243838"]].map(([label, drawn]) => ({
      label,
      value: item.colours?.[drawn] ?? drawn,
      onChange: (c, merge) => set({ colours: { ...item.colours, [drawn]: c } }, merge && `${merge}-${drawn}`),
    }));
  return [fill("Colour")];
}

/** The other colours of a page, for the Backgrounds panel. */
export function pageParts(page: Page, front: boolean, template: TemplateId, background: (change: Partial<Page>, merge?: string) => void, onPage: Change<Page>): ColourPart[] {
  const part = (name: string, key: "patternColour" | "mountColour" | "cornerColour" | "accent" | "spineColour", fallback?: string): ColourPart => ({
    name,
    value: page[key] ?? fallback,
    onChange: (colour, merge) => (key === "patternColour" ? background({ [key]: colour }, merge && `${merge}-${key}`) : onPage("Changed a colour", (old) => ({ ...old, [key]: colour }), merge && `${merge}-${key}`)),
  });
  const shape = LAYOUTS[page.layout].shape;
  return [
    ...(page.pattern ? [part("Pattern", "patternColour")] : []),
    ...(front ? [part("Cover shape", "accent", templateById(template).arch), part("Spine", "spineColour", page.bg)] : []),
    ...(!front && (shape === "polaroid" || shape === "matted") ? [part("Photo borders", "mountColour", "#FFFFFF")] : []),
    ...(!front && page.graphics.includes("corners") ? [part("Photo corners", "cornerColour", "#000000")] : []),
  ];
}

/** Photo corners sit on the layout's photos; the other decorations are items. */
export function toggleGraphic(page: Page, id: GraphicId): Page {
  if (id === "corners") {
    const on = !page.graphics.includes(id);
    // With no layout spaces left, the corners go on the boxes that came from them.
    const items = page.items?.map((i) => (i.fromLayout && (on ? !i.edge : i.edge === "corners") ? { ...i, edge: on ? "corners" : undefined, fill: on ? (page.cornerColour ?? "#000000") : undefined } : i));
    return { ...page, graphics: on ? [id] : [], items };
  }
  const there = page.items?.some((i) => i.kind === "mark" && i.name === id);
  return { ...page, items: there ? page.items!.filter((i) => !(i.kind === "mark" && i.name === id)) : [...(page.items ?? []), markItem(id, isDark(page.bg))] };
}

/** Lines and words are drawn in whichever ink shows up on the page. */
export function inkFor(element: Element, page: Page): Partial<Item> {
  if (!isDark(page.bg)) return {};
  return element.kind === "line" ? { fill: "#FFFFFF" } : element.kind === "text" ? { style: { ...element.extra.style, colour: "#FFFFFF" } } : {};
}

/** Lines up a box with the safe area of its page. `drawn` is its height on screen: a text box is as tall as its words. */
export function alignBox(box: Box, to: AlignTo, drawn: number | undefined): Box {
  const h = drawn || box.h;
  const size = extent(box.w, h, box.turn);
  const next = { ...box };
  if (to === "left") next.x = SAFE + (size.w - box.w) / 2;
  if (to === "centre") next.x = (PAGE_W - box.w) / 2;
  if (to === "right") next.x = PAGE_W - SAFE - (size.w + box.w) / 2;
  if (to === "top") next.y = SAFE + (size.h - h) / 2;
  if (to === "middle") next.y = (PAGE_H - h) / 2;
  if (to === "bottom") next.y = PAGE_H - SAFE - (size.h + h) / 2;
  return next;
}

/** Which handles a picked item gets. */
export const resizing = (item: Item | undefined) =>
  !item ? "none" : item.kind === "text" || item.kind === "line" || (item.kind === "mark" && item.name === "word") ? "width" : item.kind === "sticker" || item.kind === "qr" || (item.kind === "mark" && item.name === "dot") || (item.kind === "photo" && item.name) ? "ratio" : "free";
