import { describe, expect, it } from "vitest";

import { RANGER_FEE_EUR, formatEuro, serviceFee } from "@/lib/fees";

describe("VION fees", () => {
  it("charges no fee for Wero", () => {
    expect(serviceFee("wero")).toBe(0);
  });
  it("charges a 0.99 service fee for Visa/Mastercard", () => {
    expect(serviceFee("card")).toBe(0.99);
  });
  it("pays a Community Ranger 12 euro per task", () => {
    expect(RANGER_FEE_EUR).toBe(12);
  });
  it("formats amounts per language", () => {
    expect(formatEuro(0.99, "nl")).toBe("€0,99");
    expect(formatEuro(0.99, "en")).toBe("€0.99");
    expect(formatEuro(0, "fr")).toBe("€0,00");
    expect(formatEuro(12, "nl")).toBe("€12");
  });
});
