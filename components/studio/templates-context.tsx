"use client";

// The templates the team has switched off or made, for every place one can be chosen.
import { createContext, useContext, type ReactNode } from "react";
import { TEMPLATES, registerTemplates, type Template, type TemplateId } from "./model";

const Off = createContext<string[]>([]);
const Team = createContext<Record<string, Template>>({});

export function TemplatesProvider({ off, team, children }: { off: string[]; team: Record<string, Template>; children: ReactNode }) {
  // Set before anything below is drawn, on the server and in the browser.
  registerTemplates(team);
  return (
    <Off.Provider value={off}>
      <Team.Provider value={team}>{children}</Team.Provider>
    </Off.Provider>
  );
}

/** The templates that can be chosen. `keep` stays listed even when off: the book already uses it. */
export function useOfferedTemplates(keep?: TemplateId): TemplateId[] {
  const off = useContext(Off);
  const team = useContext(Team);
  return [...Object.keys(TEMPLATES), ...Object.keys(team)].filter((id) => id === keep || !off.includes(id));
}
