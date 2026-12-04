// Everything the Elements panel offers: shapes, lines, photo frames and stickers.
// Shapes and lines are drawn here, for Ncheta.

import { type FontId, STICKERS, stickerName } from "./assets";
import type { Category, Item, ItemKind } from "./model";

/* ---------- Shapes ---------- */

const n = (v: number) => Math.round(v * 100) / 100;

/** Points evenly round the middle of a 100 × 100 box, then stretched to touch its edges. */
function polygon(sides: number, inner = 1) {
  const count = inner === 1 ? sides : sides * 2;
  const points = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    const r = inner !== 1 && i % 2 ? inner : 1;
    return [Math.cos(angle) * r, Math.sin(angle) * r];
  });
  const [xs, ys] = [0, 1].map((axis) => points.map((p) => p[axis]));
  const fit = (v: number, all: number[]) => n(((v - Math.min(...all)) / (Math.max(...all) - Math.min(...all))) * 100);
  return `M${points.map(([x, y]) => `${fit(x, xs)} ${fit(y, ys)}`).join("L")}Z`;
}

function scallop(bumps: number) {
  const at = (i: number) => {
    const angle = (i / bumps) * Math.PI * 2;
    return `${n(50 + Math.cos(angle) * 43)} ${n(50 + Math.sin(angle) * 43)}`;
  };
  const r = n(43 * Math.sin(Math.PI / bumps));
  return `M${at(0)}${Array.from({ length: bumps }, (_, i) => `A${r} ${r} 0 0 1 ${at(i + 1)}`).join("")}Z`;
}

/** Round petals about the middle. */
function flower(petals: number, inner: number) {
  const at = (i: number, r: number) => {
    const angle = (i / petals) * Math.PI * 2 - Math.PI / 2;
    return `${n(50 + Math.cos(angle) * r)} ${n(50 + Math.sin(angle) * r)}`;
  };
  return `M${at(0, inner)}${Array.from({ length: petals }, (_, i) => `C${at(i, 58)} ${at(i + 1, 58)} ${at(i + 1, inner)}`).join("")}Z`;
}

export const SHAPES = {
  rounded: { name: "Rounded square", d: "M16 0H84Q100 0 100 16V84Q100 100 84 100H16Q0 100 0 84V16Q0 0 16 0Z" },
  circle: { name: "Circle", d: "M50 0a50 50 0 1 1 0 100a50 50 0 1 1 0-100Z" },
  arch: { name: "Arch", d: "M0 100V50a50 50 0 0 1 100 0v50Z" },
  half: { name: "Half circle", d: "M0 100C0 -33 100 -33 100 100Z" },
  heart: { name: "Heart", d: "M50 100C20 78 0 58 0 32C0 13 13 0 29 0C39 0 46 6 50 15C54 6 61 0 71 0C87 0 100 13 100 32C100 58 80 78 50 100Z" },
  triangle: { name: "Triangle", d: "M50 0L100 100H0Z" },
  corner: { name: "Corner triangle", d: "M0 0L100 100H0Z" },
  diamond: { name: "Diamond", d: polygon(4) },
  pentagon: { name: "Pentagon", d: polygon(5) },
  hexagon: { name: "Hexagon", d: polygon(6) },
  octagon: { name: "Octagon", d: "M29 0H71L100 29V71L71 100H29L0 71V29Z" },
  star: { name: "Star", d: polygon(5, 0.45) },
  sparkle: { name: "Sparkle", d: "M50 0Q57 43 100 50Q57 57 50 100Q43 57 0 50Q43 43 50 0Z" },
  burst: { name: "Burst", d: polygon(16, 0.8) },
  scallop: { name: "Scallop", d: scallop(14) },
  blob: { name: "Soft blob", d: "M53 1C75 -3 99 16 99 40C99 59 93 72 82 85C69 101 44 104 25 93C7 83 -2 65 1 45C4 21 27 6 53 1Z" },
  speech: { name: "Speech bubble", d: "M12 0H88Q100 0 100 12V64Q100 76 88 76H42L16 100L20 76H12Q0 76 0 64V12Q0 0 12 0Z" },
  banner: { name: "Banner", d: "M0 0H100L86 50L100 100H0L14 50Z" },
  arrow: { name: "Block arrow", d: "M0 30H58V0L100 50L58 100V70H0Z" },
  cross: { name: "Plus", d: "M34 0H66V34H100V66H66V100H34V66H0V34H34Z" },
  oval: { name: "Tall oval", d: "M50 0C78 0 100 22 100 50S78 100 50 100S0 78 0 50S22 0 50 0Z" },
  pointed: { name: "Pointed arch", d: "M0 100V45C0 24 28 8 50 0C72 8 100 24 100 45V100Z" },
  dome: { name: "Upside-down arch", d: "M0 0H100V50a50 50 0 0 1-100 0Z" },
  quarter: { name: "Quarter circle", d: "M0 0C55 0 100 45 100 100H0Z" },
  leaf: { name: "Leaf", d: "M0 100C0 40 40 0 100 0C100 60 60 100 0 100Z" },
  drop: { name: "Drop", d: "M50 0C68 28 88 45 88 66a38 34 0 0 1-76 0C12 45 32 28 50 0Z" },
  flower: { name: "Flower", d: flower(6, 30) },
  clover: { name: "Four petals", d: flower(4, 24) },
  cloud: { name: "Cloud", d: "M24 86C10 86 0 76 0 64C0 52 9 44 20 43C20 25 34 14 49 14C62 14 72 22 76 33C90 33 100 45 100 59C100 74 89 86 74 86Z" },
  shield: { name: "Shield", d: "M0 0H100V48C100 76 76 92 50 100C24 92 0 76 0 48Z" },
  ticket: { name: "Ticket", d: "M0 0H100V36a14 14 0 0 0 0 28V100H0V64a14 14 0 0 0 0-28Z" },
  stamp: { name: "Notched square", d: "M14 0H86Q86 14 100 14V86Q86 86 86 100H14Q14 86 0 86V14Q14 14 14 0Z" },
  ring: { name: "Ring", d: "M50 0a50 50 0 1 1 0 100a50 50 0 1 1 0-100ZM50 14a36 36 0 1 0 0 72a36 36 0 1 0 0-72Z" },
  hollowSquare: { name: "Square outline", d: "M0 0H100V100H0ZM8 8V92H92V8Z" },
  hollowArch: { name: "Arch outline", d: "M0 100V50a50 50 0 0 1 100 0v50ZM8 92H92V50a42 42 0 0 0-84 0Z" },
  star6: { name: "Six-point star", d: polygon(6, 0.58) },
  star8: { name: "Eight-point star", d: polygon(8, 0.55) },
  sun: { name: "Sunburst", d: polygon(24, 0.72) },
  parallelogram: { name: "Slanted box", d: "M22 0H100L78 100H0Z" },
  trapezoid: { name: "Trapezoid", d: "M20 0H80L100 100H0Z" },
  chevron: { name: "Chevron", d: "M0 0H62L100 50L62 100H0L38 50Z" },
  bookmark: { name: "Bookmark", d: "M0 0H100V100L50 74L0 100Z" },
  waveEdge: { name: "Wave edge", d: "M0 20C17 0 33 0 50 20S83 40 100 20V100H0Z" },
  crescent: { name: "Crescent", d: "M62 0C28 2 2 24 2 52S28 100 62 100C75 100 87 96 96 90C60 90 38 74 38 50S60 10 96 10C87 4 75 0 62 0Z" },
  bolt: { name: "Lightning", d: "M58 0L12 58H44L34 100L88 38H54L72 0Z" },
  thought: { name: "Round bubble", d: "M50 0C78 0 100 17 100 40S78 80 50 80Q42 80 36 78L12 100L18 70C7 63 0 52 0 40C0 17 22 0 50 0Z" },
} as const;

export type ShapeId = keyof typeof SHAPES;

const FRAMES: ShapeId[] = ["circle", "arch", "rounded", "heart", "oval", "pointed", "scallop", "hexagon", "octagon", "diamond", "star", "burst", "flower", "clover", "cloud", "leaf", "drop", "shield", "ticket", "stamp", "dome", "half", "quarter", "blob", "waveEdge", "parallelogram", "trapezoid", "pentagon", "triangle", "speech", "banner", "star8"];

const url = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/** Cuts a photo to a shape. */
export function frameMask(id: ShapeId) {
  const image = url(`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${SHAPES[id].d}"/></svg>`);
  return { maskImage: image, maskSize: "100% 100%", maskRepeat: "no-repeat" } as const;
}

/* ---------- Bordered frames ---------- */

/** Borders round a photo, drawn by studio.css (.edge-*). */
export const EDGES = {
  white: "White border",
  polaroid: "Polaroid",
  gold: "Gold border",
  double: "Double line",
  shadow: "Soft shadow",
  tape: "Taped",
  film: "Film strip",
  corners: "Album corners",
  mat: "Gallery mount",
  soft: "Rounded border",
} as const;

export type EdgeId = keyof typeof EDGES;

/* ---------- Lines ---------- */

type Line = {
  name: string;
  /** Straight lines are stroked end to end; a tile repeats a drawing along the length. */
  width?: number;
  dash?: string;
  round?: boolean;
  double?: boolean;
  ends?: "arrow" | "arrows" | "dots" | "diamond" | "bars" | "circles" | "heart" | "star";
  tile?: { w: number; h: number; art: (ink: string) => string };
};

export const LINES = {
  solid: { name: "Line", width: 2 },
  thick: { name: "Thick line", width: 5 },
  dashed: { name: "Dashed line", width: 2, dash: "8 5" },
  dotted: { name: "Dotted line", width: 3, dash: "0.1 7", round: true },
  double: { name: "Double line", width: 1.2, double: true },
  arrow: { name: "Arrow", width: 2, ends: "arrow" },
  arrows: { name: "Two-way arrow", width: 2, ends: "arrows" },
  dots: { name: "Dot-ended line", width: 1.5, ends: "dots" },
  divider: { name: "Diamond divider", width: 1.2, ends: "diamond" },
  hair: { name: "Fine line", width: 0.8 },
  bold: { name: "Heavy line", width: 9 },
  longDash: { name: "Long dashes", width: 2, dash: "18 7" },
  dashDot: { name: "Dash and dot", width: 2, dash: "12 5 2 5", round: true },
  bigDots: { name: "Big dots", width: 6, dash: "0.1 12", round: true },
  bars: { name: "Bar ends", width: 1.5, ends: "bars" },
  circles: { name: "Circle ends", width: 1.5, ends: "circles" },
  heart: { name: "Heart divider", width: 1.2, ends: "heart" },
  star: { name: "Star divider", width: 1.2, ends: "star" },
  wave: { name: "Wave", tile: { w: 20, h: 12, art: (c) => `<path d="M0 6q5-6 10 0t10 0" fill="none" stroke="${c}" stroke-width="1.8"/>` } },
  zigzag: { name: "Zigzag", tile: { w: 14, h: 12, art: (c) => `<path d="M0 9l7-6 7 6" fill="none" stroke="${c}" stroke-width="1.8"/>` } },
  beads: { name: "Beads", tile: { w: 18, h: 12, art: (c) => `<circle cx="5" cy="6" r="3.5" fill="${c}"/><circle cx="14" cy="6" r="1.8" fill="${c}"/>` } },
  uli: { name: "Uli line", tile: { w: 48, h: 14, art: (c) => `<path d="M4 12V8a5 5 0 0 1 10 0v4M22 2v10M27 2v10" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/><circle cx="39" cy="7" r="3" fill="${c}"/>` } },
  scallops: { name: "Scallops", tile: { w: 16, h: 12, art: (c) => `<path d="M0 3a8 7 0 0 0 16 0" fill="none" stroke="${c}" stroke-width="1.8"/>` } },
  hearts: { name: "Row of hearts", tile: { w: 18, h: 12, art: (c) => `<path d="M9 10C1 5 5-1 9 4c4-5 8 1 0 6z" fill="${c}"/>` } },
  stars: { name: "Row of stars", tile: { w: 20, h: 12, art: (c) => `<path d="M10 1l1.6 3.6 3.9.4-2.9 2.6.8 3.8-3.4-2-3.4 2 .8-3.8-2.9-2.6 3.9-.4z" fill="${c}"/>` } },
  diamonds: { name: "Row of diamonds", tile: { w: 14, h: 12, art: (c) => `<path d="M7 2l4 4-4 4-4-4z" fill="${c}"/>` } },
  triangles: { name: "Bunting", tile: { w: 16, h: 12, art: (c) => `<path d="M0 2h16v1.5H0zM3 3h10L8 11z" fill="${c}"/>` } },
  crosses: { name: "Stitches", tile: { w: 14, h: 12, art: (c) => `<path d="M4 3l6 6M10 3l-6 6" stroke="${c}" stroke-width="1.6" fill="none"/>` } },
  vine: { name: "Leaf vine", tile: { w: 28, h: 14, art: (c) => `<path d="M0 7h28" stroke="${c}" stroke-width="1" fill="none"/><path d="M6 7q0-6 7-6 0 6-7 6zM18 7q0 6 7 6 0-6-7-6z" fill="${c}"/>` } },
  weave: { name: "Woven band", tile: { w: 24, h: 14, art: (c) => `<path d="M0 0h12v3H0zM0 5.5h12v3H0zM0 11h12v3H0zM12 0h3v14h-3zM17 0h3v14h-3zM22 0h2v14h-2z" fill="${c}"/>` } },
  doubleWave: { name: "Double wave", tile: { w: 20, h: 14, art: (c) => `<path d="M0 4q5-5 10 0t10 0M0 10q5-5 10 0t10 0" fill="none" stroke="${c}" stroke-width="1.4"/>` } },
} satisfies Record<string, Line>;

export type LineId = keyof typeof LINES;

export const LINE_H = 14;

/** A line as an SVG that fills its box, so that stretching it never distorts dashes or arrow heads. */
export function lineSvg(id: LineId, ink: string) {
  const line: Line = LINES[id];
  const open = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" overflow="visible">`;
  if (line.tile) {
    const { w, h, art } = line.tile;
    return `${open}<defs><pattern id="nc-${id}-${ink.slice(1)}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${art(ink)}</pattern></defs><rect width="100%" height="${h}" fill="url(#nc-${id}-${ink.slice(1)})"/></svg>`;
  }
  const stroke = `stroke="${ink}" stroke-width="${line.width}"${line.dash ? ` stroke-dasharray="${line.dash}"` : ""}${line.round ? ` stroke-linecap="round"` : ""}`;
  const across = (y: string) => `<line x1="0" x2="100%" y1="${y}" y2="${y}" ${stroke}/>`;
  const at = (x: string, art: string) => `<svg x="${x}" y="50%" overflow="visible">${art}</svg>`;
  const head = (d: string) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${line.width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot = `<circle r="4" fill="${ink}"/>`;
  const mid = (d: string) => at("50%", `<path d="${d}" fill="${ink}"/>`);
  let body = line.double ? across("32%") + across("68%") : across("50%");
  if (line.ends === "arrow" || line.ends === "arrows") body += at("100%", head("M-8-5L0 0L-8 5"));
  if (line.ends === "arrows") body += at("0", head("M8-5L0 0L8 5"));
  if (line.ends === "dots") body += at("0", dot) + at("100%", dot);
  if (line.ends === "diamond") body += mid("M0-6L7 0L0 6L-7 0Z");
  if (line.ends === "heart") body += mid("M0 6C-11-1-5-9 0-3C5-9 11-1 0 6Z");
  if (line.ends === "star") body += mid("M0-7L2-2.2L7-2L3 1.4L4.3 6L0 3.3L-4.3 6L-3 1.4L-7-2L-2-2.2Z");
  if (line.ends === "bars") body += at("0", head("M0-6V6")) + at("100%", head("M0-6V6"));
  if (line.ends === "circles") {
    const hoop = `<circle r="4" fill="none" stroke="${ink}" stroke-width="1.5"/>`;
    body += at("0", hoop) + at("100%", hoop);
  }
  return `${open}${body}</svg>`;
}

/* ---------- Ready-made words ---------- */

const words = (id: string, text: string, font: FontId, px: number, w: number, find: string): Element => ({
  id: `words:${id}`,
  name: text,
  words: `words text title ${find}`,
  kind: "text",
  extra: { text, w, style: { font, px, align: "center" } },
});

export const WORD_ELEMENTS: Element[] = [
  words("wedding-day", "Our wedding day", "script", 26, 240, "wedding"),
  words("married", "Just married", "allura", 28, 220, "wedding"),
  words("mr-mrs", "Mr & Mrs", "pinyon", 30, 200, "wedding"),
  words("ever-after", "Happily ever after", "stylescript", 24, 240, "wedding love"),
  words("two-families", "Two families, one love", "cormorant", 20, 260, "wedding family"),
  words("save-date", "Save the date", "cinzel", 18, 220, "wedding"),
  words("trad", "Traditional marriage", "playfair", 18, 260, "traditional wedding"),
  words("igba-nkwu", "Igba Nkwu", "cinzel", 24, 220, "traditional igbo wine carrying"),
  words("idana", "Idana", "cormorant", 30, 180, "traditional yoruba engagement"),
  words("aso-ebi", "Aso ebi squad", "lobster", 22, 220, "traditional friends owambe"),
  words("owambe", "Owambe!", "alfa", 28, 220, "party traditional"),
  words("birthday", "Happy birthday", "pacifico", 26, 240, "birthday"),
  words("cheers", "Cheers to many more", "dancing", 24, 260, "birthday anniversary"),
  words("fifty", "Fabulous at 50", "abril", 24, 240, "birthday"),
  words("anniversary", "Happy anniversary", "parisienne", 28, 260, "anniversary love"),
  words("still-us", "Still us", "script", 32, 180, "anniversary love"),
  words("little-one", "Welcome, little one", "caveat", 28, 260, "baby naming"),
  words("naming", "Naming ceremony", "quicksand", 18, 240, "baby"),
  words("first-year", "My first year", "fredoka", 24, 220, "baby birthday"),
  words("class", "Class of 2027", "bebas", 32, 220, "graduation school"),
  words("did-it", "We did it!", "anton", 28, 200, "graduation"),
  words("congrats", "Congratulations", "dancing", 28, 260, "graduation wedding"),
  words("loving-memory", "In loving memory", "cormorant", 24, 250, "memorial"),
  words("forever", "Forever in our hearts", "allura", 26, 270, "memorial love"),
  words("life", "A life well lived", "lora", 18, 240, "memorial"),
  words("thank-god", "Thank God", "playfair", 24, 200, "faith thanksgiving"),
  words("blessed", "Blessed", "alexbrush", 36, 180, "faith"),
  words("travels", "Our travels", "amatic", 36, 200, "travel holiday"),
  words("postcard", "Wish you were here", "patrick", 24, 250, "travel holiday"),
  words("family", "Family first", "montserrat", 20, 220, "family"),
  words("home", "There’s no place like home", "sacramento", 28, 290, "family home"),
  words("best-day", "The best day", "charm", 26, 220, "everyday"),
];

/* ---------- The catalogue ---------- */

export type Element = {
  id: string;
  name: string;
  /** Extra words a search should find it by. */
  words: string;
  kind: ItemKind;
  extra: Partial<Item>;
};

const TALL: ShapeId[] = ["arch", "pointed", "dome", "oval", "hollowArch"];
/** Shapes that go onto the page twice as wide as they are tall. */
export const WIDE: ShapeId[] = ["half", "banner", "arrow", "ticket", "waveEdge"];

const size = (id: ShapeId, w: number): [number, number] => [w, TALL.includes(id) ? w * 1.3 : WIDE.includes(id) ? w / 2 : w];

export const SHAPE_ELEMENTS: Element[] = [
  { id: "shape:square", name: "Rectangle", words: "shape square box", kind: "rect", extra: { w: 90, h: 90 } },
  ...(Object.keys(SHAPES) as ShapeId[]).map((id): Element => {
    const [w, h] = size(id, 90);
    // Circles stay ellipses, as in books made before there were other shapes.
    return { id: `shape:${id}`, name: SHAPES[id].name, words: "shape", kind: id === "circle" ? "ellipse" : "shape", extra: id === "circle" ? { w, h } : { name: id, w, h } };
  }),
];

export const LINE_ELEMENTS: Element[] = (Object.keys(LINES) as LineId[]).map((id) => ({
  id: `line:${id}`,
  name: LINES[id].name,
  words: "line divider border",
  kind: "line",
  extra: { name: id, w: 160, h: LINE_H },
}));

export const FRAME_ELEMENTS: Element[] = FRAMES.map((id) => {
  const [w, h] = size(id, 130);
  return { id: `frame:${id}`, name: `${SHAPES[id].name} frame`, words: "photo frame picture", kind: "photo", extra: { name: id, w, h } };
});

export const EDGE_ELEMENTS: Element[] = (Object.keys(EDGES) as EdgeId[]).map((id) => ({
  id: `edge:${id}`,
  name: `${EDGES[id]} frame`,
  words: "photo frame picture border",
  kind: "photo",
  extra: { edge: id, w: 150, h: id === "polaroid" ? 140 : 112 },
}));

const sticker = (name: string, group: string): Element => ({ id: `sticker:${name}`, name: stickerName(name), words: `sticker graphic ${group.toLowerCase()}`, kind: "sticker", extra: { name } });

export const STICKER_GROUPS = Object.keys(STICKERS) as (keyof typeof STICKERS)[];

export const STICKER_ELEMENTS: Element[] = STICKER_GROUPS.flatMap((group) => STICKERS[group].map((name) => sticker(name, group)));

export const QR_ELEMENT: Element = { id: "qr", name: "QR code", words: "qr code video voice link scan", kind: "qr", extra: {} };

export const ELEMENTS: Element[] = [...STICKER_ELEMENTS, ...SHAPE_ELEMENTS, ...LINE_ELEMENTS, ...FRAME_ELEMENTS, ...EDGE_ELEMENTS, ...WORD_ELEMENTS, QR_ELEMENT];

const SUGGESTED: Record<Category, string[]> = {
  Wedding: ["sticker:ring", "sticker:bouquet", "frame:arch", "sticker:two-hearts", "line:divider", "frame:heart", "sticker:dove", "sticker:clinking-glasses"],
  Traditional: ["sticker:long-drum", "line:uli", "frame:arch", "sticker:crown", "line:beads", "sticker:musical-notes", "frame:scallop", "sticker:palm-tree"],
  Baby: ["sticker:baby", "sticker:teddy-bear", "frame:circle", "sticker:footprints", "sticker:rainbow", "frame:scallop", "sticker:baby-bottle", "shape:heart"],
  Birthday: ["sticker:balloon", "sticker:birthday-cake", "sticker:party-popper", "shape:burst", "sticker:wrapped-gift", "frame:star", "sticker:crown", "sticker:confetti-ball"],
  Graduation: ["sticker:graduation-cap", "sticker:trophy", "sticker:glowing-star", "shape:banner", "sticker:sparkles", "frame:circle", "shape:star", "sticker:party-popper"],
  Memorial: ["sticker:candle", "sticker:dove", "sticker:folded-hands", "line:divider", "sticker:rose", "frame:arch", "sticker:herb", "frame:circle"],
  Travel: ["sticker:airplane", "sticker:world-map", "sticker:camera-with-flash", "line:dashed", "sticker:palm-tree", "sticker:sun", "frame:rounded", "line:wave"],
  Anniversary: ["words:anniversary", "sticker:two-hearts", "line:heart", "frame:oval", "sticker:clinking-glasses", "edge:gold", "sticker:rose", "words:still-us"],
  Faith: ["words:thank-god", "sticker:folded-hands", "sticker:dove", "frame:pointed", "line:divider", "sticker:candle", "words:blessed", "frame:arch"],
  Everyday: ["sticker:house", "sticker:camera-with-flash", "sticker:sunflower", "frame:rounded", "sticker:butterfly", "line:wave", "shape:blob", "sticker:red-heart"],
};

const byId = new Map(ELEMENTS.map((e) => [e.id, e]));

export const elementsByIds = (ids: string[]) => ids.flatMap((id) => byId.get(id) ?? []);

export const suggested = (category: Category) => elementsByIds(SUGGESTED[category]);

export function findElements(query: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  // A trailing “s” is dropped so that “hearts” also finds “heart”.
  return ELEMENTS.filter((e) => terms.every((t) => `${e.name} ${e.words}`.toLowerCase().includes(t.replace(/s$/, ""))));
}
