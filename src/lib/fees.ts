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

export type BikeKind = "ebike" | "cargo";
export type RideInput = { bike: BikeKind; minutes: number; pass: boolean; method: PaymentMethod };

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Provisional ride cost. E-bike: per started half hour, capped per day; a monthly pass
 * covers the first 30 minutes. Cargo bike: per started hour, capped per day; no pass benefit.
 * The service fee applies only when there is something to pay.
 */
export function rideCost({ bike, minutes, pass, method }: RideInput): { ride: number; fee: number; total: number } {
  const mins = Math.max(0, minutes);
  let ride: number;
  if (bike === "ebike") {
    const billable = pass ? Math.max(0, mins - 30) : mins;
    ride = Math.min(Math.ceil(billable / 30) * PROVISIONAL.ebike, PROVISIONAL.ebikeDay);
  } else {
    ride = Math.min(Math.ceil(mins / 60) * PROVISIONAL.cargo, PROVISIONAL.cargoDay);
  }
  ride = round2(ride);
  const fee = ride > 0 ? serviceFee(method) : 0;
  return { ride, fee, total: round2(ride + fee) };
}
