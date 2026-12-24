import { bookingStatus, pendingDocuments } from "./tracking";
import type { Booking } from "./types";

/** Dashboard totals reflect this browser's bookings, never invented shipment history. */
export function bookingOverview(bookings: Booking[]) {
  const active = bookings.filter((b) => b.tracking !== null && bookingStatus(b) !== "Delivered");
  return {
    active,
    requested: bookings.filter((b) => bookingStatus(b) === "Requested"),
    containers: active.reduce((sum, b) => sum + b.quantity, 0),
    pending: bookings.reduce((sum, b) => sum + pendingDocuments(b).length, 0),
  };
}
