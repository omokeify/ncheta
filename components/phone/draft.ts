"use client";

// The choices made on the way to a new book, kept for this tab while the person moves between steps.
import { useCallback, useEffect, useState } from "react";
import { TEMPLATES, type TemplateId } from "@/components/studio/model";

export type Draft = { template: TemplateId; photoIds: string[]; title: string; binding: "soft" | "hard"; pages: number | null };

const KEY = "ncheta.new-book";
const EMPTY: Draft = { template: "classic", photoIds: [], title: "", binding: "hard", pages: null };

function read(): Draft {
  try {
    const saved = { ...EMPTY, ...JSON.parse(sessionStorage.getItem(KEY) ?? "{}") } as Draft;
    return saved.template in TEMPLATES ? saved : { ...saved, template: "classic" };
  } catch {
    return EMPTY;
  }
}

export function clearDraft() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // Blocked storage: there was nothing kept.
  }
}

/** `draft` is null until it has been read, which only the browser can do. */
export function useDraft() {
  const [draft, setDraft] = useState<Draft | null>(null);
  useEffect(() => setDraft(read()), []);
  const change = useCallback((next: Partial<Draft>) => {
    setDraft((old) => {
      const draft = { ...(old ?? read()), ...next };
      try {
        sessionStorage.setItem(KEY, JSON.stringify(draft));
      } catch {
        // Kept on the screen only.
      }
      return draft;
    });
  }, []);
  return [draft, change] as const;
}
