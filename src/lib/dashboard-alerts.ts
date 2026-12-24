import { differenceInCalendarDays, parseISO } from "date-fns";
import { bookingStatus, pendingDocuments } from "./tracking";
import type { Booking } from "./types";

export function delayAlerts(bookings: Booking[]) {
  return bookings.flatMap((booking) => {
    if (!booking.tracking || bookingStatus(booking) !== "In transit") return [];
    const days = differenceInCalendarDays(parseISO(booking.tracking.latestEta), parseISO(booking.sailing.eta));
    return days > 0 ? [{ booking, days, id: `${booking.ref}:${booking.tracking.latestEta}` }] : [];
  });
}

export function attentionTasks(bookings: Booking[]) {
  return bookings.flatMap((booking) => {
    const missing = pendingDocuments(booking);
    const tasks: { id: string; kind: "documents" | "confirmation"; booking: Booking; missing: string[] }[] = [];
    if (missing.length) tasks.push({ id: `${booking.ref}:documents`, kind: "documents", booking, missing });
    if (bookingStatus(booking) === "Requested") tasks.push({ id: `${booking.ref}:confirmation`, kind: "confirmation", booking, missing: [] });
    return tasks;
  }).sort((a, b) => Number(a.kind === "confirmation") - Number(b.kind === "confirmation"));
}
