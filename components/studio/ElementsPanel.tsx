"use client";

// The Elements tool: search, recently used, suggestions and categories.

import { type ReactNode, useState } from "react";
import { FONTS, stickerSrc } from "./assets";
import {
  type Element, type LineId, type ShapeId, EDGE_ELEMENTS, FRAME_ELEMENTS, LINE_ELEMENTS, QR_ELEMENT, SHAPES, SHAPE_ELEMENTS, STICKER_ELEMENTS, STICKER_GROUPS, WIDE, WORD_ELEMENTS,
  elementsByIds, findElements, lineSvg, suggested,
} from "./elements";
import { Icon } from "./icons";
import { type Category, type GraphicId, type Page, GRAPHICS } from "./model";

const RECENT_KEY = "ncheta-recent-elements";

function readRecent(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

const shape = (id: ShapeId, fill = "currentColor") => (
  <svg viewBox="0 0 100 100" preserveAspectRatio={WIDE.includes(id) || id === "oval" ? "none" : "xMidYMid meet"} className={WIDE.includes(id) ? "wide" : id === "oval" ? "narrow" : undefined} aria-hidden="true">
    <path d={SHAPES[id].d} fill={fill} />
  </svg>
);

function Art({ element }: { element: Element }) {
  const name = element.extra.name;
  if (element.kind === "sticker") return <img src={stickerSrc(name!)} alt="" loading="lazy" draggable={false} />;
  if (element.kind === "line") return <span className="el-line" dangerouslySetInnerHTML={{ __html: lineSvg(name as LineId, "#243838") }} />;
  if (element.kind === "text") {
    const font = FONTS[element.extra.style!.font!];
    return (
      <span className="el-words" style={{ fontFamily: font.family, fontWeight: font.weight }}>
        {element.name}
      </span>
    );
  }
  if (element.extra.edge)
    return (
      <span className={`el-edge item-photo edge-${element.extra.edge}`}>
        <span />
      </span>
    );
  if (element.kind === "photo") return <span className="el-frame">{shape(name as ShapeId)}</span>;
  if (element.kind === "qr") return <Icon name="qr" size={36} />;
  if (element.kind === "rect") return <span className="el-square" />;
  return shape(element.kind === "ellipse" ? "circle" : (name as ShapeId));
}

type CategoryId = "shapes" | "stickers" | "frames" | "lines" | "words" | "marks";

const CATEGORY_TILES: { id: CategoryId | "grids" | "qr"; name: string; colour: string; art: ReactNode }[] = [
  { id: "shapes", name: "Shapes", colour: "#7B61FF", art: shape("star", "#fff") },
  { id: "stickers", name: "Stickers", colour: "#FF7833", art: <img src={stickerSrc("sunflower")} alt="" /> },
  { id: "frames", name: "Frames", colour: "#2E6B3A", art: shape("arch", "#E5FDCB") },
  { id: "lines", name: "Lines", colour: "#243838", art: <span className="el-line" dangerouslySetInnerHTML={{ __html: lineSvg("wave", "#B2FA63") }} /> },
  { id: "words", name: "Words", colour: "#4B3F8F", art: <span style={{ fontFamily: FONTS.script.family, fontSize: 30 }}>Aa</span> },
  { id: "grids", name: "Grids", colour: "#C8553D", art: <Icon name="templates" size={30} /> },
  { id: "marks", name: "Page marks", colour: "#1F3A5F", art: shape("sparkle", "#F6D77A") },
  { id: "qr", name: "QR code", colour: "#5A3A28", art: <Icon name="qr" size={30} /> },
];

/** What a tile dragged onto a page carries. */
export const ELEMENT_DRAG = "text/nc-element";

type Use = (element: Element) => void;

function Tiles({ items, onAdd, onUsed, className = "el-grid" }: { items: Element[]; onAdd: Use; onUsed: Use; className?: string }) {
  return (
    <div className={className}>
      {items.map((e) => (
        <button
          key={e.id}
          type="button"
          className="el"
          title={e.name}
          aria-label={`Add ${e.name}`}
          onClick={() => onAdd(e)}
          draggable
          onDragStart={(event) => {
            event.dataTransfer.setData(ELEMENT_DRAG, e.id);
            event.dataTransfer.effectAllowed = "copy";
          }}
          // Only a drag that landed somewhere counts as having used it.
          onDragEnd={(event) => event.dataTransfer.dropEffect !== "none" && onUsed(e)}
        >
          <Art element={e} />
        </button>
      ))}
    </div>
  );
}

function Row({ title, items, onAdd, onUsed }: { title: string; items: Element[]; onAdd: Use; onUsed: Use }) {
  const [all, setAll] = useState(false);
  return (
    <section>
      <div className="row">
        <h3 className="el-title">{title}</h3>
        {items.length > 4 ? (
          <button type="button" className="link" aria-expanded={all} onClick={() => setAll(!all)}>
            {all ? "Show less" : "See all"}
          </button>
        ) : null}
      </div>
      <Tiles className="el-grid four" items={all ? items : items.slice(0, 4)} onAdd={onAdd} onUsed={onUsed} />
    </section>
  );
}

type Props = {
  page: Page;
  /** What the book is for, which decides what is suggested. */
  occasion: Category;
  onAdd: (element: Element) => void;
  onGraphic: (id: GraphicId) => void;
  onGrids: () => void;
  /** Set while the next element chosen takes the place of the picked one. */
  onCancelReplace?: () => void;
  /** On a phone there is no dragging, so the hints say what to tap. */
  touch?: boolean;
};

export function ElementsPanel({ page, occasion, onAdd, onGraphic, onGrids, onCancelReplace, touch }: Props) {
  const has = (id: GraphicId) => (id === "corners" ? page.graphics.includes(id) : !!page.items?.some((i) => i.kind === "mark" && i.name === id));
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | null>(null);
  const [group, setGroup] = useState(STICKER_GROUPS[0]);
  const [recent, setRecent] = useState(readRecent);

  function add(element: Element) {
    remember(element);
    onAdd(element);
  }

  function remember(element: Element) {
    const next = [element.id, ...recent.filter((id) => id !== element.id)].slice(0, 16);
    setRecent(next);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // Recently used is a convenience; a full or blocked store only loses that.
    }
  }

  const found = query.trim() ? findElements(query) : null;
  const used = elementsByIds(recent);

  function body() {
    if (found)
      return found.length ? <Tiles items={found} onAdd={add} onUsed={remember} /> : <p className="hint">Nothing matches “{query.trim()}”. Try “heart”, “flower”, “line” or “frame”.</p>;

    if (!category)
      return (
        <>
          {used.length ? <Row title="Recently used" items={used} onAdd={add} onUsed={remember} /> : null}
          <Row title="Recommended for you" items={suggested(occasion)} onAdd={add} onUsed={remember} />
          <section>
            <h3 className="el-title">Browse categories</h3>
            <div className="el-cats">
              {CATEGORY_TILES.map((c) => (
                <button key={c.id} type="button" onClick={() => (c.id === "grids" ? onGrids() : c.id === "qr" ? add(QR_ELEMENT) : setCategory(c.id))}>
                  <span style={{ background: c.colour }}>{c.art}</span>
                  {c.name}
                </button>
              ))}
            </div>
          </section>
        </>
      );

    const name = CATEGORY_TILES.find((c) => c.id === category)!.name;
    return (
      <section>
        <button type="button" className="el-back" onClick={() => setCategory(null)}>
          <Icon name="back" size={18} />
          {name}
        </button>
        {category === "shapes" ? <Tiles items={SHAPE_ELEMENTS} onAdd={add} onUsed={remember} /> : null}
        {category === "lines" ? <Tiles className="el-grid two-up" items={LINE_ELEMENTS} onAdd={add} onUsed={remember} /> : null}
        {category === "words" ? (
          <>
            <p className="hint">{touch ? "Add the words, then tap Edit to change them." : "Add the words, then click them twice on the page to change them."}</p>
            <Tiles className="el-grid two-up" items={WORD_ELEMENTS} onAdd={add} onUsed={remember} />
          </>
        ) : null}
        {category === "frames" ? (
          <>
            <p className="hint">{touch ? "Add a frame, then choose its photo." : "Add a frame, then drag a photo into it."}</p>
            <h3 className="el-title">Borders</h3>
            <Tiles items={EDGE_ELEMENTS} onAdd={add} onUsed={remember} />
            <h3 className="el-title">Shapes</h3>
            <Tiles items={FRAME_ELEMENTS} onAdd={add} onUsed={remember} />
          </>
        ) : null}
        {category === "stickers" ? (
          <>
            <div className="chips">
              {STICKER_GROUPS.map((g) => (
                <button key={g} type="button" className={g === group ? "schip on" : "schip"} aria-pressed={g === group} onClick={() => setGroup(g)}>
                  {g}
                </button>
              ))}
            </div>
            <Tiles items={STICKER_ELEMENTS.filter((e) => e.words.endsWith(group.toLowerCase()))} onAdd={add} onUsed={remember} />
          </>
        ) : null}
        {category === "marks" ? (
          <>
            <p className="hint">{`Ready-placed touches for the selected page. ${touch ? "Tap" : "Click"} one on the page to move, resize or recolour it. ${touch ? "Tap" : "Click"} it here again to take it off.`}</p>
            <div className="gfx">
              {GRAPHICS.map((g) => (
                <button key={g.id} type="button" aria-pressed={has(g.id)} onClick={() => onGraphic(g.id)}>
                  <span className={`gicon gicon-${g.id}`}>{g.id === "word" ? "Hooray" : null}</span>
                  <span className="mono">{g.name}</span>
                </button>
              ))}
            </div>
          </>
        ) : null}
      </section>
    );
  }

  return (
    <>
      <p className="ptitle">Elements</p>
      {onCancelReplace ? (
        <div className="replacing" role="status">
          Choose what to put in its place.
          <button type="button" className="link" onClick={onCancelReplace}>
            Cancel
          </button>
        </div>
      ) : null}
      <input type="search" className="el-search" placeholder="Search elements" aria-label="Search elements" value={query} onChange={(e) => setQuery(e.target.value)} />
      {body()}
    </>
  );
}
