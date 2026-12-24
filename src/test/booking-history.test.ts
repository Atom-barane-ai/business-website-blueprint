import { describe, expect, it } from "vitest";
import { HISTORY_DESTINATIONS, historySummary, historyValue } from "@/lib/booking-history";

describe("Reference sample booking history", () => {
  it("matches the reference totals and destination averages", () => {
    const rows = historySummary();
    expect(rows.reduce((sum, row) => sum + row.totalContainers, 0)).toBe(74);
    expect(rows.reduce((sum, row) => sum + row.freight, 0)).toBe(252690);
    expect(rows.map((row) => row.average)).toEqual([2051, 5256, 2418, 5361, 1897]);
  });
  it("preserves the reference monthly stacks and total freight when switching metrics", () => {
    expect([0, 1, 2, 3, 4, 5].map((month) => HISTORY_DESTINATIONS.reduce((sum, row) => sum + historyValue(row, month, "containers"), 0))).toEqual([17, 12, 14, 15, 12, 4]);
    expect(HISTORY_DESTINATIONS.reduce((sum, row) => sum + row.containers.reduce((subtotal, _, month) => subtotal + historyValue(row, month, "freight"), 0), 0)).toBeCloseTo(252690);
  });
});