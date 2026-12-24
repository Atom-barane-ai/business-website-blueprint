import { describe, expect, it } from "vitest";
import { buildSampleBookings } from "@/data/sampleBookings";
import { attentionTasks, delayAlerts } from "@/lib/dashboard-alerts";
import { addDaysISO } from "@/lib/format";

function samples() { return buildSampleBookings(new Date(2026, 11, 24)); }

describe("Dashboard alerts and attention", () => {
  it("shows the calendar-day ETA delay only for shipments in transit", () => {
    const bookings = samples().map((b) => b.tracking ? { ...b, tracking: { ...b.tracking, latestEta: addDaysISO(b.sailing.eta, 2) } } : b);
    expect(delayAlerts(bookings).map((a) => ({ ref: a.booking.ref, days: a.days }))).toEqual([{ ref: "FR-2412-0871", days: 2 }]);
    expect(delayAlerts(samples())).toEqual([]);
  });
  it("does not show early or unchanged arrivals as delayed", () => {
    const bookings = samples().map((b) => b.tracking ? { ...b, tracking: { ...b.tracking, latestEta: addDaysISO(b.sailing.eta, -1) } } : b);
    expect(delayAlerts(bookings)).toEqual([]);
  });
  it("shows documents and confirmation as separate tasks for the same booking", () => {
    expect(attentionTasks(samples()).map((t) => t.id)).toEqual(["FR-2412-1043:documents", "FR-2412-0871:documents", "FR-2412-1043:confirmation"]);
    expect(attentionTasks(samples())[0]?.missing).toEqual(["Phytosanitary certificate", "Certificate of origin"]);
  });
  it("removes document tasks when every filename is present", () => {
    const bookings = samples().map((b) => ({ ...b, documents: { ...b.documents, phyto: { fileName: "phyto.pdf", later: false }, coo: { fileName: "origin.pdf", later: false } } }));
    expect(attentionTasks(bookings).map((t) => t.kind)).toEqual(["confirmation"]);
    expect(attentionTasks([])).toEqual([]);
  });
});
