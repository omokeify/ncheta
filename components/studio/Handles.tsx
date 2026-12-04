"use client";

// The move, resize and turn handles round the picked object (react-moveable, MIT).
// The object is restyled directly while the pointer is down; the book changes once, on letting go.

import { type Ref, useRef } from "react";
import Moveable from "react-moveable";

/** Position and size in page units. For the design's own parts, x and y are how far they have been moved. */
export type Box = { x: number; y: number; w: number; h: number; turn: number };

type Props = {
  ref: Ref<Moveable>;
  target: HTMLElement | null;
  /** An item has its own place on the page; the design's own parts are offset from theirs. */
  free: boolean;
  box: Box;
  movable: boolean;
  resize: "none" | "width" | "free" | "ratio";
  onBusy: (busy: boolean) => void;
  onChange: (box: Box) => void;
};

const SNAP = { top: true, left: true, bottom: true, right: true, center: true, middle: true };
const round = (n: number) => Math.round(n * 10) / 10;
const DIRECTIONS = { none: [], width: ["w", "e"], free: ["nw", "n", "ne", "w", "e", "sw", "s", "se"], ratio: ["nw", "ne", "sw", "se"] };

export function Handles({ ref, target, free, box, movable, resize, onBusy, onChange }: Props) {
  const start = useRef(box);
  const now = useRef(box);
  const changed = useRef(false);

  const page = target?.closest(".ppage");
  const guides = page ? [page, ...page.querySelectorAll<HTMLElement>("[data-obj], .pslot")].filter((el) => el !== target) : [];

  function begin() {
    start.current = now.current = box;
    changed.current = false;
  }

  function show(el: HTMLElement | SVGElement, next: Box) {
    now.current = { x: round(next.x), y: round(next.y), w: round(next.w), h: round(next.h), turn: Math.round(next.turn) };
    if (!changed.current) onBusy(true);
    changed.current = true;
    if (free) {
      el.style.left = `${now.current.x}px`;
      el.style.top = `${now.current.y}px`;
      el.style.transform = `rotate(${now.current.turn}deg)`;
    } else el.style.transform = `translate(${now.current.x}px, ${now.current.y}px) rotate(${now.current.turn}deg)`;
  }

  function end() {
    onBusy(false);
    if (changed.current) onChange(now.current);
  }

  return (
    <Moveable
      ref={ref}
      target={target}
      origin={false}
      draggable={movable}
      rotatable={movable}
      rotationPosition="top"
      resizable={resize !== "none"}
      keepRatio={resize === "ratio"}
      renderDirections={DIRECTIONS[resize]}
      snappable={movable}
      snapThreshold={5}
      snapDirections={SNAP}
      elementSnapDirections={SNAP}
      elementGuidelines={guides}
      snapRotationDegrees={[0, 90, 180, 270]}
      snapRotationThreshold={4}
      throttleDrag={0}
      onDragStart={begin}
      onDrag={(e) => show(e.target, { ...start.current, x: start.current.x + e.beforeDist[0], y: start.current.y + e.beforeDist[1] })}
      onDragEnd={end}
      onRotateStart={begin}
      onRotate={(e) => show(e.target, { ...start.current, turn: e.rotation })}
      onRotateEnd={end}
      onResizeStart={begin}
      onResize={(e) => {
        const w = Math.max(12, e.width);
        const h = Math.max(12, e.height);
        e.target.style.width = `${w}px`;
        if (resize !== "width") e.target.style.height = `${h}px`;
        show(e.target, { ...start.current, x: start.current.x + e.drag.beforeDist[0], y: start.current.y + e.drag.beforeDist[1], w, h: resize === "width" ? start.current.h : h });
      }}
      onResizeEnd={end}
    />
  );
}
