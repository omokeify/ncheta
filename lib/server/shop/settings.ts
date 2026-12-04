import "server-only";
import { randomUUID } from "node:crypto";
import type { Prices, Zone } from "@/lib/shop";
import { supabaseConfig } from "../config";
import { store } from "./store";

// Development only, so the order flow can be tried. A real site starts with no prices.
const TEST_PRICES: Prices = Object.fromEntries(
  ["small", "medium", "large"].flatMap((size, s) =>
    ["soft", "hard"].flatMap((cover, c) => [0, 1, 2].map((band) => [`${size}.${cover}.${band}`, 1000 * (10 + s * 4 + c * 3 + band * 2)])),
  ),
);

const ZONES: Zone[] = [
  { id: "enugu", name: "Enugu", states: ["Enugu"], price: null, days: "" },
  { id: "lagos", name: "Lagos", states: ["Lagos"], price: null, days: "" },
  { id: "southeast", name: "Rest of the southeast", states: ["Anambra", "Abia", "Ebonyi", "Imo"], price: null, days: "" },
  { id: "nigeria", name: "Rest of Nigeria", states: [], price: null, days: "" },
];

export async function prices(): Promise<Prices> {
  const saved = await store().get<{ values: Prices }>("settings", "prices");
  return saved?.values ?? (supabaseConfig ? {} : TEST_PRICES);
}

export async function zones(): Promise<Zone[]> {
  const saved = await store().get<{ values: Zone[] }>("settings", "zones");
  return saved?.values ?? (supabaseConfig ? ZONES : ZONES.map((z, i) => ({ ...z, price: 2000 + i * 1000, days: "3–7 working days" })));
}

export type Change = { at: string; by: string; what: string };

async function record(by: string, what: string) {
  const entry: Change = { at: new Date().toISOString(), by, what };
  await store().update("history", randomUUID(), () => entry);
}

export async function savePrices(values: Prices, by: string) {
  await store().update("settings", "prices", () => ({ values }));
  await record(by, "Prices updated");
}

export async function saveZones(values: Zone[], by: string) {
  await store().update("settings", "zones", () => ({ values }));
  await record(by, "Delivery zones updated");
}

/** Book templates the team has switched off. New books can't be started with them. */
export async function hiddenTemplates(): Promise<string[]> {
  return (await store().get<{ values: string[] }>("settings", "templates"))?.values ?? [];
}

export async function setTemplate(id: string, name: string, on: boolean, by: string) {
  await store().update<{ values: string[] }>("settings", "templates", (current) => {
    const off = (current?.values ?? []).filter((v) => v !== id);
    return { values: on ? off : [...off, id] };
  });
  await record(by, `Template “${name}” switched ${on ? "on" : "off"}`);
}

export async function history() {
  return (await store().list<Change>("history")).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 20);
}
