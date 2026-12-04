"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { templateOf, type Slide } from "@/lib/cards";

type Props = {
  template: string;
  to: string;
  from: string;
  message: string;
  slides: Slide[];
  voice: string | null;
  /** The card's code when its owner is looking before sending. */
  preview?: string;
};

/** A card as the person opening it sees it: the front, then one photo or video at a time. */
export function Viewer({ template, to, from, message, slides, voice, preview }: Props) {
  const look = templateOf(template);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const count = slides.length + 1;
  const slide = at ? slides[at - 1] : null;
  const go = (n: number) => setAt((i) => Math.max(0, Math.min(count - 1, i + n)));

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      // A video being used keeps the arrows for itself.
      if (e.target instanceof HTMLVideoElement) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  const toggle = () => {
    const sound = audio.current!;
    if (sound.paused) void sound.play().catch(() => setPlaying(false));
    else sound.pause();
  };

  return (
    <main className="card-view" data-live>
      <div className="card-stage">
        <div className="card-bars" role="img" aria-label={`Page ${at + 1} of ${count}`}>
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className={i <= at ? "on" : undefined} />
          ))}
        </div>
        <div className="card-top">
          <p>
            <b>{from ? `From ${from}` : "A Memory Card"}</b>
            {preview ? <span className="mono">This is what they’ll see</span> : null}
          </p>
          {voice ? (
            <button type="button" className="card-voice" aria-pressed={playing} onClick={toggle}>
              {playing ? "❚❚ Pause voice" : "▶ Voice note"}
            </button>
          ) : null}
          {preview ? (
            <Link className="card-close" href={`/cards/${preview}`} aria-label="Close preview">
              ×
            </Link>
          ) : null}
        </div>
        {voice ? <audio ref={audio} src={voice} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} /> : null}

        {slide ? (
          <figure className="card-slide">
            {slide.kind === "video" ? (
              <video key={slide.id} src={slide.src} poster={slide.poster} controls playsInline preload="metadata" onPlay={() => audio.current?.pause()} />
            ) : (
              <img key={slide.id} src={slide.src} alt={slide.caption || `Photo ${at} on this card`} onClick={() => go(1)} />
            )}
            {slide.caption ? <figcaption>{slide.caption}</figcaption> : null}
          </figure>
        ) : (
          <div className="card-front" style={{ background: look.colour }}>
            {to ? <p className="mono">To {to}</p> : null}
            <span className="cards-arch" style={{ background: look.accent }} aria-hidden="true" />
            <h1>{look.greeting}</h1>
            {message ? <p>{message}</p> : null}
          </div>
        )}

        <div className="card-turn">
          <button type="button" onClick={() => go(-1)} disabled={!at}>
            Back
          </button>
          {at < count - 1 ? (
            <button type="button" className="next" onClick={() => go(1)}>
              {at ? "Next" : "Open"}
            </button>
          ) : (
            <button type="button" className="next" onClick={() => setAt(0)} disabled={count === 1}>
              Start again
            </button>
          )}
        </div>
        {!preview && at === count - 1 ? (
          <Link className="card-make" href="/">
            Make your own on Ncheta
          </Link>
        ) : null}
      </div>
    </main>
  );
}
