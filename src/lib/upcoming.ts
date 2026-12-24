import { differenceInCalendarDays, parseISO } from "date-fns";
import { bookingStatus } from "./tracking";
import type { Booking } from "./types";

export function upcomingMilestones(bookings: Booking[], today: Date) {
  return bookings.flatMap((booking) => {
    if (bookingStatus(booking) === "Delivered") return [];
    const dates = [
      { label: "Booking cut-off", date: booking.sailing.bookingCutoff, cutoff: true },
      { label: "Port cut-off", date: booking.sailing.portCutoff, cutoff: true },
      { label: "Departure", date: booking.sailing.etd, cutoff: false },
      { label: "Arrival", date: booking.tracking?.latestEta ?? booking.sailing.eta, cutoff: false },
    ];
    return dates.map((event) => ({ ...event, ref: booking.ref, days: differenceInCalendarDays(parseISO(event.date), today) })).filter((event) => event.days >= 0);
  }).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
}