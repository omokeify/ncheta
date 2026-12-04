"use client";

import { useEffect, useRef, useState } from "react";
import { LIMITS, cardMedia, type Voice } from "@/lib/cards";

// AAC first, which every phone can play back.
const FORMATS = ["audio/mp4;codecs=mp4a.40.2", "audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Record, hear, replace or remove the card's one voice note. */
export function VoiceNote({ code, first }: { code: string; first: Voice | null }) {
  const [voice, setVoice] = useState(first);
  const [state, setState] = useState<"idle" | "asking" | "recording" | "saving">("idle");
  const [seconds, setSeconds] = useState(0);
  const [problem, setProblem] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const gone = useRef(false);

  useEffect(() => {
    gone.current = false;
    return () => {
      // Leaving the page lets go of the microphone and saves nothing.
      gone.current = true;
      if (recorder.current?.state === "recording") recorder.current.stop();
    };
  }, []);

  useEffect(() => {
    if (state !== "recording") return;
    const began = Date.now();
    const timer = setInterval(() => {
      const passed = Math.floor((Date.now() - began) / 1000);
      setSeconds(passed);
      if (passed >= LIMITS.voiceSeconds && recorder.current?.state === "recording") recorder.current.stop();
    }, 250);
    return () => clearInterval(timer);
  }, [state]);

  async function save(blob: Blob, length: number) {
    setState("saving");
    try {
      const response = await fetch(`/api/cards/${code}/file?kind=voice&seconds=${length}`, { method: "POST", headers: { "content-type": blob.type }, body: blob });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error ?? "The recording couldn’t be saved.");
      setVoice(body.voice);
    } catch (error) {
      setProblem(error instanceof TypeError ? "The connection dropped. Record it again." : (error as Error).message);
    }
    setState("idle");
  }

  async function record() {
    setProblem("");
    const format = typeof MediaRecorder === "undefined" ? undefined : FORMATS.find((f) => MediaRecorder.isTypeSupported(f));
    if (!format || !navigator.mediaDevices?.getUserMedia) {
      return setProblem("This browser can’t record here. Open Ncheta in Chrome or Safari over a secure (https) link.");
    }
    setState("asking");
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setState("idle");
      return setProblem("The microphone is blocked or missing. Allow it for this site, then try again.");
    }
    if (gone.current) return stream.getTracks().forEach((t) => t.stop());
    const chunks: Blob[] = [];
    const began = Date.now();
    const next = new MediaRecorder(stream, { mimeType: format, audioBitsPerSecond: 64_000 });
    next.ondataavailable = (e) => chunks.push(e.data);
    next.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      if (!gone.current) void save(new Blob(chunks, { type: format.split(";")[0] }), Math.round((Date.now() - began) / 1000));
    };
    recorder.current = next;
    setSeconds(0);
    next.start();
    setState("recording");
  }

  async function remove() {
    setProblem("");
    const response = await fetch(`/api/cards/${code}/file`, { method: "DELETE" }).catch(() => null);
    if (response?.ok) setVoice(null);
    else setProblem("The recording couldn’t be removed. Try again.");
  }

  return (
    <section className="card card-voicebox" aria-label="Voice note">
      <p className="mono">Voice note{voice && state === "idle" ? ` · ${clock(voice.seconds)}` : ""}</p>
      {state === "recording" ? (
        <>
          <p className="card-clock" role="timer">
            {clock(seconds)} <span>/ {clock(LIMITS.voiceSeconds)}</span>
          </p>
          <button type="button" className="cta" onClick={() => recorder.current?.stop()}>
            Stop and save
          </button>
        </>
      ) : (
        <>
          {voice ? <audio key={voice.key} controls preload="none" src={cardMedia(code, voice.key)} /> : null}
          <button type="button" className="cta2" disabled={state !== "idle"} onClick={record}>
            {state === "saving" ? "Saving…" : state === "asking" ? "Waiting for the microphone…" : voice ? "Record again" : "Record a voice note"}
          </button>
          {voice && state === "idle" ? (
            <button type="button" className="text-button danger" onClick={remove}>
              Remove voice note
            </button>
          ) : null}
        </>
      )}
      {problem ? (
        <p className="form-error" role="alert">
          {problem}
        </p>
      ) : null}
    </section>
  );
}
