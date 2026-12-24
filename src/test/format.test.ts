import { describe, expect, it } from "vitest";

import { formatRupiah } from "@/lib/format";
import { plans } from "@/lib/site-data";

describe("formatRupiah", () => {
  it("shows prices in rupiah with dot thousands separators", () => {
    expect(formatRupiah(499000)).toBe("Rp499.000");
    expect(formatRupiah(1250000)).toBe("Rp1.250.000");
  });
});

describe("pricing plans", () => {
  it("charges Rp149.000 for Basic, Rp299.000 for Pro and Rp499.000 for Premium", () => {
    expect(plans.map((p) => [p.name, formatRupiah(p.price)])).toEqual([
      ["Basic", "Rp149.000"],
      ["Pro", "Rp299.000"],
      ["Premium", "Rp499.000"],
    ]);
  });

  it("recommends only the Pro plan", () => {
    expect(plans.filter((p) => p.recommended).map((p) => p.name)).toEqual(["Pro"]);
  });
});
