"use client";

/**
 * Image stream hero: two rails of cards riding toward the viewer.
 *
 * Changed for Ncheta: plain CSS (image-stream-hero.css) instead of Tailwind classes, and an
 * optional `cardClassName` so the cards can take a brand shape.
 */

import * as React from "react";
import { cn } from "@/lib/utils";
import "./image-stream-hero.css";

/* ── the corridor ────────────────────────────────────────────────
 * Two rails ride from far behind the screen toward the viewer, and
 * perspective makes each card grow and sweep outward as it comes.
 *
 * 1. Depth is authored as apparent size, geometrically: each card is
 *    a constant ratio bigger than the one behind it.
 * 2. The rails open hard at first and then hold (`fan` > 1), so the
 *    ribbon leaves the centre flat, bends once and runs out.
 * 3. Neither end of the loop is on screen. A card dies past the edge,
 *    and is born across the axis (`railBirth` < 0) so that the centre
 *    never opens up.
 *
 * Every length is in `cqw`, a percentage of the container's width, so
 * the corridor keeps its proportions at any size.
 * ─────────────────────────────────────────────────────────────── */

export type CorridorPath = {
  /** Strength of the projection. Lower is a more dramatic rush. @default 30 */
  perspective?: number;
  /** Card width in world units. @default 18 */
  cardWidth?: number;
  /** Card height in world units. @default 25 */
  cardHeight?: number;
  /** Corner radius applied to each card. @default 0.4 */
  cardRadius?: number;
  /** On-screen card height where a card is born. @default 2.6 */
  birthHeight?: number;
  /** On-screen card height as a card leaves the frame. @default 46 */
  exitHeight?: number;
  /** Lateral offset at birth. Negative starts the card across the axis. @default -11 */
  railBirth?: number;
  /** Lateral offset once the rails have opened. @default 44 */
  railExit?: number;
  /** How front-loaded the opening is. @default 3.3 */
  fan?: number;
  /** Y-rotation at birth, degrees. @default 6 */
  turnBirth?: number;
  /** Y-rotation at exit, degrees. @default 28 */
  turnExit?: number;
  /** Keyframe stops used to trace the curve. @default 24 */
  stops?: number;
};

const PATH: Required<CorridorPath> = {
  perspective: 30,
  cardWidth: 18,
  cardHeight: 25,
  cardRadius: 0.4,
  birthHeight: 2.6,
  exitHeight: 46,
  railBirth: -11,
  railExit: 44,
  fan: 3.3,
  turnBirth: 6,
  turnExit: 28,
  stops: 24,
};

/** Sample the path once so the CSS keyframes trace the real curve. */
function keyframes(dir: 1 | -1, name: string, p: Required<CorridorPath>) {
  const steps: string[] = [];
  for (let s = 0; s <= p.stops; s++) {
    const u = s / p.stops;
    const scale = (p.birthHeight / p.cardHeight) * Math.pow(p.exitHeight / p.birthHeight, u);
    const z = p.perspective * (1 - 1 / scale);
    const rail = p.railExit - (p.railExit - p.railBirth) * Math.pow(1 - u, p.fan);
    const turn = p.turnBirth + (p.turnExit - p.turnBirth) * u;
    steps.push(`${(u * 100).toFixed(2)}%{transform:translate3d(${(dir * rail).toFixed(2)}cqw,0,${z.toFixed(2)}cqw) rotateY(${(-dir * turn).toFixed(2)}deg)}`);
  }
  return `@keyframes ${name}{${steps.join("")}}`;
}

export type StreamImage = {
  src: string;
  /** The corridor is aria-hidden, so this is only for other treatments. */
  alt?: string;
};

export type ImageStreamHeroProps = {
  /** Images cycled onto both rails. Fewer than `cards` simply repeat. */
  images: StreamImage[];
  /** Cards on each rail at once. @default 9 */
  cards?: number;
  /** Seconds for one card to travel the whole corridor. @default 18 */
  speed?: number;
  /** Vertical placement of the corridor's axis, as a percentage of height. @default 55 */
  axis?: number;
  /** Override any part of the corridor geometry. */
  path?: CorridorPath;
  /** Added to every card. */
  cardClassName?: string;
  /** Content rendered above the corridor. */
  children?: React.ReactNode;
  className?: string;
};

export function ImageStreamHero({ images, cards = 9, speed = 18, axis = 55, path, cardClassName, children, className, ...props }: React.ComponentProps<"div"> & ImageStreamHeroProps) {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const right = `ish-r-${id}`;
  const left = `ish-l-${id}`;
  const card = `ish-c-${id}`;

  const p = React.useMemo(() => ({ ...PATH, ...path }), [path]);

  const css = React.useMemo(
    () =>
      `${keyframes(1, right, p)}${keyframes(-1, left, p)}` +
      // Pausing keeps the corridor whole, as a finished still.
      `@media(prefers-reduced-motion:reduce){.${card}{animation-play-state:paused!important}}`,
    [right, left, card, p],
  );

  return (
    <div className={cn("ish", className)} {...props} style={{ containerType: "inline-size", ...props.style }}>
      <style>{css}</style>

      <div aria-hidden className="ish-stage" style={{ perspective: `${p.perspective}cqw`, perspectiveOrigin: `50% ${axis}%` }}>
        <div className="ish-space">
          {[right, left].map((name) =>
            Array.from({ length: cards }, (_, i) => {
              // Both rails walk the same sequence, so the left mirrors the right.
              const img = images[i % Math.max(images.length, 1)];
              return (
                <div
                  key={`${name}-${i}`}
                  className={cn(card, "ish-card", cardClassName)}
                  style={{
                    left: "50%",
                    top: `${axis}%`,
                    width: `${p.cardWidth}cqw`,
                    height: `${p.cardHeight}cqw`,
                    marginLeft: `${-p.cardWidth / 2}cqw`,
                    marginTop: `${-p.cardHeight / 2}cqw`,
                    borderRadius: `${p.cardRadius}cqw`,
                    animation: `${name} ${speed}s linear infinite`,
                    // A negative delay drops each card mid-flight, so the corridor starts full.
                    animationDelay: `${-(i * speed) / cards}s`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  {img ? <img src={img.src} alt={img.alt ?? ""} decoding="async" className="ish-img" draggable={false} /> : null}
                </div>
              );
            }),
          )}
        </div>
      </div>

      {children}
    </div>
  );
}

export default ImageStreamHero;
