import { describe, expect, it } from "vitest";
import { buildSampleBookings } from "@/data/sampleBookings";
import { upcomingMilestones } from "@/lib/upcoming";

describe("Coming up milestones", () => {
  it("shows future cut-offs, departures and latest arrivals in date order", () => {
    const bookings = buildSampleBookings(new Date(2026, 11, 24));
    expect(upcomingMilestones(bookings, new Date(2026, 11, 24)).map(({ label, date, days }) => ({ label, date, days }))).toEqual([
      { label: "Booking cut-off", date: "2026-12-28", days: 4 },
      { label: "Port cut-off", date: "2026-12-30", days: 6 },
      { label: "Departure", date: "2027-01-01", days: 8 },
      { label: "Arrival", date: "2027-01-08", days: 15 },
      { label: "Arrival", date: "2027-01-15", days: 22 },
    ]);
  });
  it("includes today's milestones, omits delivered shipments and limits the list to five", () => {
    const bookings = buildSampleBookings(new Date(2026, 11, 24));
    const events = upcomingMilestones(bookings, new Date(2026, 11, 28));
    expect(events[0]?.days).toBe(0);
    expect(events.some((event) => event.ref === "FR-2411-0412")).toBe(false);
    expect(upcomingMilestones([...bookings, ...bookings.map((b) => ({ ...b, ref: `${b.ref}-copy` }))], new Date(2026, 11, 24))).toHaveLength(5);
    expect(upcomingMilestones([], new Date())).toEqual([]);
  });
});