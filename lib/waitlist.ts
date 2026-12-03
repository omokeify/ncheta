// Shared by the form and the API so both apply the same rules.
export type WaitlistInput = { name: string; email: string; phone: string; marketing: boolean; source: string };
export type WaitlistErrors = Partial<Record<"name" | "email" | "phone", string>>;

/** Returns the 10 digits after +234, or null when the number is not usable. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "").replace(/^234/, "").replace(/^0/, "");
  return /^[789]\d{9}$/.test(digits) ? digits : null;
}

export function validateWaitlist(input: WaitlistInput): WaitlistErrors {
  const errors: WaitlistErrors = {};
  if (input.name.trim().length < 2 || input.name.length > 100) errors.name = "Enter your full name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim()) || input.email.length > 200) errors.email = "Enter an email like you@example.com";
  if (!normalisePhone(input.phone)) errors.phone = "Enter 10 digits after +234, like 803 123 4567";
  return errors;
}
