import { describe, expect, it } from "vitest";
import { buildSampleBookings } from "@/data/sampleBookings";
import { bookingOverview } from "@/lib/overview";
import { confirmBooking } from "@/lib/tracking";

const samples = () => buildSampleBookings(new Date(2026, 11, 24));

describe("Shipment dashboard", () => {
  it("counts only confirmed, non-delivered bookings as active", () => {
    const overview = bookingOverview(samples());
    expect(overview.active.map((b) => b.ref)).toEqual(["FR-2412-0871"]);
    expect(overview.requested.map((b) => b.ref)).toEqual(["FR-2412-1043"]);
  });
  it("counts active containers, not requested or delivered containers", () => {
    expect(bookingOverview(samples()).containers).toBe(1);
    const bookings = samples();
    const first = bookings[0];
    if (!first) throw new Error("Missing sample booking");
    bookings[0] = confirmBooking(first, "TEST 123456 7");
    expect(bookingOverview(bookings).containers).toBe(3);
  });
  it("counts documents without a filename as pending even when marked upload later", () => {
    expect(bookingOverview(samples()).pending).toBe(4);
    expect(bookingOverview([])).toMatchObject({ containers: 0, pending: 0, active: [], requested: [] });
  });
});
