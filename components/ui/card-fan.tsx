"use client";

// A deck of cards fanned around a front card, with handwritten-style notes and drawn arrows.
// Drag or swipe, tap a card to bring it forward, use the arrow keys, or let it turn by itself.

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./card-fan.css";

export type FanItem = {
  id: string;
  /** Short note shown beside the card when it is near the front. */
  note: string;
  /** What the card is, for screen readers (defaults to the note). */
  label?: string;
  content: ReactNode;
};

export type CardFanProps = {
  items: FanItem[];
  initialIndex?: number;
  /** Turns by itself until someone touches it. */
  autoplay?: boolean;
  interval?: number;
  showDots?: boolean;
  label?: string;
  onChange?: (index: number, item: FanItem) => void;
  className?: string;
};

const ARROWS = {
  side: "M6 8 C 18 2, 34 6, 30 18 C 26 28, 12 22, 20 14 C 30 6, 46 20, 52 46",
  up: "M24 50 C 30 40, 40 38, 36 30 C 32 24, 22 30, 28 22 C 34 12, 30 8, 26 4",
};

/** Puts an arrowhead at the end of a curve, pointing along it. */
function tip(d: string) {
  const [cx, cy, x, y] = d.match(/-?\d+(\.\d+)?/g)!.map(Number).slice(-4);
  return `translate(${x} ${y}) rotate(${(Math.atan2(y - cy, x - cx) * 180) / Math.PI + 45})`;
}

function Arrow({ d, flip }: { d: string; flip?: boolean }) {
  return (
    <svg width="58" height="52" viewBox="0 0 64 56" style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden="true">
      <path className="fan-line" d={d} pathLength={1} />
      <path className="fan-head" d="M0 0 l-7 -4 M0 0 l-3 -7" transform={tip(d)} />
    </svg>
  );
}

/** place: -1 above left, 0 below, 1 above right. */
function Note({ text, place }: { text: string; place: number }) {
  return (
    <div className={cn("fan-note", place < 0 && "left", place > 0 && "right", place === 0 && "below")} aria-hidden="true">
      {place === 0 ? <Arrow d={ARROWS.up} /> : null}
      <span>{text}</span>
      {place !== 0 ? <Arrow d={ARROWS.side} flip={place > 0} /> : null}
    </div>
  );
}

export default function CardFan({ items, initialIndex, autoplay = true, interval = 4200, showDots = true, label = "Cards", onChange, className }: CardFanProps) {
  const id = useId();
  // A deck of three or four is dealt twice, so that there are cards on both sides of the front one.
  const count = items.length;
  const deck = count > 2 && count < 5 ? [...items, ...items] : items;
  const n = deck.length;
  const start = initialIndex ?? Math.floor(count / 2);
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const sim = useRef({ pos: start, vel: 0, target: start, down: false, dragging: false, x: 0, t: 0, speed: 0, moved: 0, hover: false, settled: true });
  const front = useRef(start);
  const [active, setActive] = useState(start);
  const [width, setWidth] = useState(0);
  const [drawing, setDrawing] = useState(0);
  const [touched, setTouched] = useState(false);

  const narrow = width < 560;
  const cardW = Math.round(narrow ? Math.max(130, Math.min(200, width * 0.46)) : Math.max(150, Math.min(230, width * 0.23)));
  const cardH = Math.round(cardW * 1.3);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const watch = new ResizeObserver(() => setWidth(el.getBoundingClientRect().width));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  /** The shortest way round the deck. */
  const wrap = useCallback(
    (offset: number) => {
      const x = ((offset % n) + n) % n;
      return x > n / 2 ? x - n : x;
    },
    [n],
  );

  // Moves the cards by writing their styles directly, so React doesn't render every frame.
  useEffect(() => {
    if (!width) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = performance.now();
    let drawn = NaN;
    const step = (now: number) => {
      frame = requestAnimationFrame(step);
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const s = sim.current;
      if (!s.dragging) {
        s.vel += (190 * (s.target - s.pos) - 24 * s.vel) * dt;
        s.pos += s.vel * dt;
        if (still || (Math.abs(s.target - s.pos) < 0.0005 && Math.abs(s.vel) < 0.002)) {
          s.pos = s.target;
          s.vel = 0;
        }
      }
      const settled = !s.dragging && Math.abs(s.pos - s.target) < 0.02;
      if (settled !== s.settled) {
        s.settled = settled;
        if (settled) setDrawing((g) => g + 1);
      }
      const nearest = ((Math.round(s.pos) % n) + n) % n;
      if (nearest !== front.current && Math.abs(s.pos - Math.round(s.pos)) < 0.25) {
        front.current = nearest;
        setActive(nearest);
        drawn = NaN; // a new note may have appeared
      }
      if (s.pos === drawn) return;
      drawn = s.pos;

      for (let i = 0; i < n; i++) {
        const el = cards.current[i];
        if (!el) continue;
        const o = wrap(i - s.pos);
        const a = Math.abs(o);
        const side = Math.sign(o);
        const near = cardW * (narrow ? 0.9 : 0.97);
        const x = side * (a <= 1 ? a * near : near + (a - 1) * cardW * (narrow ? 0.45 : 0.6));
        const y = Math.pow(a, 1.35) * cardW * 0.07;
        const turn = side * Math.min(a, 2.6) * 7.5;
        const scale = 1 - Math.min(a, 3) * 0.085;
        const blur = Math.max(0, a - 1.05) * 2;
        const grey = Math.max(0, Math.min(1, (a - 1.08) * 0.8));
        const seen = a > 2.6 ? Math.max(0, 1 - (a - 2.6) * 1.6) : 1;
        el.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${turn.toFixed(3)}deg) scale(${scale.toFixed(4)})`;
        el.style.zIndex = String(100 - Math.round(a * 10));
        el.style.opacity = seen.toFixed(3);
        el.style.pointerEvents = seen < 0.2 ? "none" : "auto";
        const body = el.firstElementChild as HTMLElement;
        body.style.filter = blur > 0.05 || grey > 0.02 ? `blur(${blur.toFixed(2)}px) grayscale(${grey.toFixed(2)})` : "none";
        const note = el.querySelector<HTMLElement>(".fan-note");
        if (note) {
          note.style.opacity = Math.max(0, 1 - Math.abs(o - Math.round(wrap(i - s.target))) * 3).toFixed(3);
          note.style.rotate = `${(-turn * 0.55).toFixed(2)}deg`;
        }
      }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [n, width, cardW, narrow, wrap]);

  useEffect(() => {
    onChange?.(active % count, deck[active]);
    // Only a change of front card is news.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const go = useCallback((delta: number) => {
    sim.current.target = Math.round(sim.current.target) + delta;
  }, []);
  const goTo = (i: number) => {
    const s = sim.current;
    const now = ((Math.round(s.target) % n) + n) % n;
    s.target = Math.round(s.target) + wrap(i - now);
    setTouched(true);
  };
  /** Goes to whichever copy of a card is closest. */
  const show = (i: number) => {
    const now = ((Math.round(sim.current.target) % n) + n) % n;
    const copies = n === count ? [i] : [i, i + count];
    goTo(copies.reduce((best, c) => (Math.abs(wrap(c - now)) < Math.abs(wrap(best - now)) ? c : best)));
  };

  useEffect(() => {
    if (!autoplay || touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = true;
    const watch = new IntersectionObserver((entries) => (seen = entries[0].isIntersecting));
    if (stage.current) watch.observe(stage.current);
    const timer = setInterval(() => {
      if (seen && !sim.current.hover && !sim.current.down && !document.hidden) go(1);
    }, interval);
    return () => {
      clearInterval(timer);
      watch.disconnect();
    };
  }, [autoplay, touched, interval, go]);

  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    Object.assign(sim.current, { down: true, x: e.clientX, t: performance.now(), speed: 0, moved: 0 });
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const s = sim.current;
    if (!s.down) return;
    const now = performance.now();
    const dx = e.clientX - s.x;
    s.moved += Math.abs(dx);
    s.x = e.clientX;
    // A drag only starts after a little movement, so that a tap still reaches the card.
    if (!s.dragging) {
      if (s.moved < 6) return;
      s.dragging = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setTouched(true);
    }
    const k = 1 / (cardW * 0.97);
    s.pos -= dx * k;
    s.speed = s.speed * 0.7 + ((-dx * k) / Math.max(0.001, (now - s.t) / 1000)) * 0.3;
    s.t = now;
  };
  const up = () => {
    const s = sim.current;
    s.down = false;
    if (!s.dragging) return;
    s.dragging = false;
    s.target = Math.round(s.pos + Math.max(-3, Math.min(3, s.speed * 0.22)));
    s.vel = s.speed * 0.6;
  };

  // The front card leans toward a mouse pointer.
  const tilt = (e: PointerEvent<HTMLDivElement>, i: number) => {
    if (e.pointerType !== "mouse" || i !== front.current || sim.current.dragging) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${((0.5 - y) * 12).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * 14).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--sheen", "1");
  };
  const untilt = (e: PointerEvent<HTMLDivElement>) => {
    for (const [name, value] of [["--rx", "0deg"], ["--ry", "0deg"], ["--sheen", "0"]]) e.currentTarget.style.setProperty(name, value);
  };

  return (
    <div
      className={cn("card-fan", className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        setTouched(true);
        go(e.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <div
        ref={stage}
        className="fan-stage"
        style={{ height: cardH + 202 }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerEnter={(e) => (sim.current.hover = e.pointerType === "mouse")}
        onPointerLeave={() => {
          sim.current.hover = false;
          up();
        }}
      >
        <div className="fan-row" style={{ height: cardH }}>
          {deck.map((item, i) => {
            const slot = Math.round(wrap(i - active));
            const noted = narrow ? slot === 0 : Math.abs(slot) <= 1;
            return (
              <div
                key={`${item.id}-${i}`}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                className="fan-card"
                style={{ width: cardW, height: cardH }}
                onClick={() => sim.current.moved < 6 && goTo(i)}
                role="group"
                aria-label={item.label ?? item.note}
                aria-current={i === active ? "true" : undefined}
                aria-hidden={i >= count ? i !== active : active === i + count}
              >
                <div className="fan-tilt" style={{ borderRadius: Math.round(cardW * 0.11) }} onPointerMove={(e) => tilt(e, i)} onPointerLeave={untilt}>
                  <div className="fan-face" style={{ borderRadius: Math.round(cardW * 0.08) } as CSSProperties}>
                    {item.content}
                    <div className="fan-sheen" />
                  </div>
                </div>
                {noted && width ? <Note key={`${id}-${drawing}-${slot}`} text={item.note} place={slot} /> : null}
              </div>
            );
          })}
        </div>
      </div>
      {showDots ? (
        <div className="fan-dots">
          {items.map((item, i) => (
            <button key={item.id} type="button" aria-label={`Show ${item.label ?? item.note}`} aria-current={i === active % count ? "true" : undefined} onClick={() => show(i)} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
