import { describe, expect, it } from "vitest";
import { QUICK_SEARCHES, quickSearchParams } from "@/lib/quick-search";

describe("Dashboard quick search", () => {
  it("opens each reference route with cargo ready in two days", () => {
    expect(QUICK_SEARCHES.map(({ pol, pod }) => quickSearchParams(pol, pod, new Date(2026, 11, 24)))).toEqual([
      { pol: "INNSA", pod: "NLRTM", movement: "p2p", date: "2026-12-26" },
      { pol: "INMUN", pod: "AEJEA", movement: "p2p", date: "2026-12-26" },
      { pol: "INMAA", pod: "SGSIN", movement: "p2p", date: "2026-12-26" },
      { pol: "INTUT", pod: "SADMM", movement: "p2p", date: "2026-12-26" },
    ]);
  });
  it("keeps the two-day offset across the end of the year", () => {
    expect(quickSearchParams("INNSA", "NLRTM", new Date(2026, 11, 31)).date).toBe("2027-01-02");
  });
});