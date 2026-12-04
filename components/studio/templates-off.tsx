"use client";

// The templates the team has switched off in the console, for every place one can be chosen.
import { createContext, useContext, type ReactNode } from "react";
import { TEMPLATES, type TemplateId } from "./model";

const Off = createContext<string[]>([]);

export function TemplatesOff({ off, children }: { off: string[]; children: ReactNode }) {
  return <Off.Provider value={off}>{children}</Off.Provider>;
}

/** The templates that can be chosen. `keep` stays listed even when off: the book already uses it. */
export function useOfferedTemplates(keep?: TemplateId): TemplateId[] {
  const off = useContext(Off);
  return (Object.keys(TEMPLATES) as TemplateId[]).filter((id) => id === keep || !off.includes(id));
}
