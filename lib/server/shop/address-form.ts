// Reads and checks an address from a submitted form.
import "server-only";
import { randomUUID } from "node:crypto";
import { parseTarget } from "@/lib/library";
import { STATES, type Address } from "@/lib/shop";
import { UserError } from "../config";

const text = (form: FormData, name: string, max = 120) => String(form.get(name) ?? "").trim().slice(0, max);

export function readAddress(form: FormData): Address {
  const phone = parseTarget("phone", text(form, "phone", 30));
  const address = {
    id: randomUUID(), label: text(form, "label", 30) || "Home", name: text(form, "name", 80), phone: phone?.value ?? "",
    line: text(form, "line", 160), city: text(form, "city", 60), state: text(form, "state", 30),
  };
  if (!address.name) throw new UserError("Who should the courier ask for?");
  if (!phone) throw new UserError("Enter a phone number the courier can call.");
  if (!address.line || !address.city) throw new UserError("Enter the street address and town.");
  if (!STATES.includes(address.state)) throw new UserError("Choose a state.");
  return address;
}
