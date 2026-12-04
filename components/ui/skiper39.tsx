"use client";

/**
 * Skiper 39 Canvas_Landing_004 — React + Canvas, by @gurvinder-singh02 (Skiper UI, https://gxuri.me).
 * Inspired by and adapted from https://codepen.io/zadvorsky/pen/xxwbBQV
 * Illustrations by https://www.openpeeps.com/
 * Free use requires attribution to Skiper UI; none is required with Skiper UI Pro.
 *
 * Changed for Ncheta: figures are tinted in brand colours, scaled to fit a small panel, plain CSS
 * instead of Tailwind classes, still for people who ask for less motion, and cleaned up on unmount.
 */

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

const BRAND = ["#B2FA63", "#FF7833", "#B2A1FF", "#FFFFFF"];

// Height of the drawing area in sprite pixels: smaller makes the figures bigger.
const STAGE_HEIGHT = 400;
// How far a figure's lowest point sits below the top of its cell.
const FIGURE_BOTTOM = 278;

interface CrowdCanvasProps {
  /** Sprite sheet of figures laid out in a grid. */
  src: string;
  /** Figures across the sheet. */
  rows?: number;
  /** Figures down the sheet. */
  cols?: number;
  colors?: string[];
  className?: string;
}

type Peep = { rect: [number, number, number, number]; x: number; y: number; anchorY: number; scaleX: number; walk?: gsap.core.Timeline };

const takeRandom = <T,>(list: T[]) => list.splice(Math.floor(Math.random() * list.length), 1)[0];

/** A copy of the sheet with each figure's white areas coloured; black lines stay black. */
function tint(img: HTMLImageElement, across: number, down: number, colors: string[]) {
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  ctx.globalCompositeOperation = "multiply";
  const width = canvas.width / across;
  const height = canvas.height / down;
  for (let i = 0; i < across * down; i++) {
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect((i % across) * width, Math.floor(i / across) * height, width, height);
  }
  // Filling also painted the transparent background, so cut back to the original shapes.
  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(img, 0, 0);
  return canvas;
}

export function CrowdCanvas({ src, rows = 15, cols = 7, colors = BRAND, className }: CrowdCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const palette = colors.join();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stage = { width: 0, height: STAGE_HEIGHT };
    const all: Peep[] = [];
    const waiting: Peep[] = [];
    const crowd: Peep[] = [];
    let sheet: HTMLCanvasElement | null = null;
    let scale = 1;

    const render = () => {
      if (!sheet) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(scale, scale);
      for (const peep of crowd) {
        const [sx, sy, width, height] = peep.rect;
        ctx.save();
        ctx.translate(peep.x, peep.y);
        ctx.scale(peep.scaleX, 1);
        ctx.drawImage(sheet, sx, sy, width, height, 0, 0, width, height);
        ctx.restore();
      }
      ctx.restore();
    };

    const addToCrowd = () => {
      const peep = takeRandom(waiting);
      const width = peep.rect[2];
      const rightward = Math.random() > 0.5;
      const endX = rightward ? stage.width : 0;
      peep.scaleX = rightward ? 1 : -1;
      peep.x = rightward ? -width : stage.width + width;
      // Most stand near the front; none so high that the bottom of the drawing shows.
      peep.y = peep.anchorY = stage.height - FIGURE_BOTTOM + 90 * (1 - gsap.parseEase("power2.in")(Math.random()));

      const walk = gsap
        .timeline({
          onComplete: () => {
            crowd.splice(crowd.indexOf(peep), 1);
            waiting.push(peep);
            addToCrowd();
          },
        })
        .timeScale(gsap.utils.random(0.5, 1.2))
        .to(peep, { duration: 10, x: endX, ease: "none" }, 0)
        .to(peep, { duration: 0.25, repeat: 39, yoyo: true, y: peep.anchorY - 10 }, 0);

      peep.walk = walk;
      crowd.push(peep);
      crowd.sort((a, b) => a.anchorY - b.anchorY);
      return walk;
    };

    const clear = () => {
      crowd.forEach((peep) => peep.walk?.kill());
      crowd.length = 0;
      waiting.length = 0;
    };

    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      if (!sheet || !clientWidth || !clientHeight) return;
      canvas.width = clientWidth * devicePixelRatio;
      canvas.height = clientHeight * devicePixelRatio;
      scale = canvas.height / stage.height;
      stage.width = canvas.width / scale;

      clear();
      waiting.push(...all);
      // Enough to feel busy without hiding one another.
      const size = Math.min(all.length, Math.ceil(stage.width / 38));
      for (let i = 0; i < size; i++) {
        const walk = addToCrowd().progress(Math.random());
        if (still) walk.pause();
      }
      render();
    };

    const img = new Image();
    img.onload = () => {
      const width = img.naturalWidth / rows;
      const height = img.naturalHeight / cols;
      for (let i = 0; i < rows * cols; i++) {
        all.push({ rect: [(i % rows) * width, Math.floor(i / rows) * height, width, height], x: 0, y: 0, anchorY: 0, scaleX: 1 });
      }
      sheet = tint(img, rows, cols, palette.split(","));
      resize();
      if (!still) gsap.ticker.add(render);
    };
    img.src = src;

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      img.onload = null;
      observer.disconnect();
      gsap.ticker.remove(render);
      clear();
    };
  }, [src, rows, cols, palette]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

export default CrowdCanvas;
