// Amounts stated in the VION masterplan. Change them here only.
export const RANGER_FEE_EUR = 12;
export const CARD_SERVICE_FEE_EUR = 0.99;
export const WERO_FEE_EUR = 0;

export type PaymentMethod = "wero" | "card";

export function serviceFee(method: PaymentMethod): number {
  return method === "wero" ? WERO_FEE_EUR : CARD_SERVICE_FEE_EUR;
}

/** Whole euros print without cents ("€12"); nl and fr use a decimal comma. */
export function formatEuro(amount: number, lang: "nl" | "fr" | "en"): string {
  const text = Number.isInteger(amount) && amount !== 0 ? String(amount) : amount.toFixed(2);
  return `€${lang === "en" ? text : text.replace(".", ",")}`;
}

// Provisional launch prices, set from Brussels market rates. Not final.
export const PROVISIONAL = {
  ebike: 1.5, // per started half hour
  ebikeDay: 12,
  cargo: 4, // per hour
  cargoDay: 24,
  pass: 9, // per month
  social: 4.5, // per month
  dock: 12, // per month
} as const;
export type PlanKey = "ebike" | "cargo" | "pass" | "social" | "dock";
