import { describe, expect, it } from "vitest";

import { RANGER_FEE_EUR, formatEuro, rideCost, serviceFee } from "@/lib/fees";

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

describe("provisional ride cost", () => {
  it("charges an e-bike 1.50 per started half hour", () => {
    expect(rideCost({ bike: "ebike", minutes: 45, pass: false, method: "wero" }).total).toBe(3);
  });
  it("never charges an e-bike more than 12 a day", () => {
    expect(rideCost({ bike: "ebike", minutes: 600, pass: false, method: "wero" }).ride).toBe(12);
  });
  it("includes the first 30 minutes with a monthly pass", () => {
    expect(rideCost({ bike: "ebike", minutes: 30, pass: true, method: "card" })).toEqual({ ride: 0, fee: 0, total: 0 });
    expect(rideCost({ bike: "ebike", minutes: 45, pass: true, method: "wero" }).ride).toBe(1.5);
  });
  it("charges a cargo bike 4 per started hour, at most 24 a day", () => {
    expect(rideCost({ bike: "cargo", minutes: 90, pass: true, method: "wero" }).ride).toBe(8);
    expect(rideCost({ bike: "cargo", minutes: 900, pass: false, method: "wero" }).ride).toBe(24);
  });
  it("adds 0.99 for a card payment and nothing for Wero", () => {
    expect(rideCost({ bike: "ebike", minutes: 30, pass: false, method: "card" }).total).toBe(2.49);
    expect(rideCost({ bike: "ebike", minutes: 30, pass: false, method: "wero" }).total).toBe(1.5);
  });
});
