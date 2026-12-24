import { addDaysISO } from "./format";
import type { Booking, BookingStatus, DocKey } from "./types";

const ALL_STAGES = [
  "Booking confirmed",
  "Empty reefer picked up",
  "Cargo stuffed",
  "Gated in at POL",
  "Customs cleared",
  "Departed",
  "Transshipment",
  "Arrived at POD",
  "Delivered",
];

export const BOOKING_STATUSES: BookingStatus[] = ["Requested", "Confirmed", "In transit", "Delivered"];

export const DOCUMENT_LABELS: Record<DocKey, string> = {
  invoice: "Commercial invoice",
  packingList: "Packing list",
  phyto: "Phytosanitary certificate",
  coo: "Certificate of origin",
};

export const DOC_KEYS: DocKey[] = ["invoice", "packingList", "phyto", "coo"];

/** The transshipment stage appears only for sailings that are not direct. */
export function stagesFor(direct: boolean): string[] {
  return direct ? ALL_STAGES.filter((s) => s !== "Transshipment") : ALL_STAGES;
}

export function bookingStatus(booking: Pick<Booking, "tracking" | "sailing">): BookingStatus {
  if (!booking.tracking) return "Requested";
  const stages = stagesFor(booking.sailing.direct);
  if (booking.tracking.stage >= stages.length - 1) return "Delivered";
  if (booking.tracking.stage >= stages.indexOf("Departed")) return "In transit";
  return "Confirmed";
}

/** Tracking opens only once the booking is confirmed. */
export function canTrack(booking: Pick<Booking, "tracking">): boolean {
  return booking.tracking !== null;
}

export function confirmBooking(booking: Booking, containerNumber: string): Booking {
  if (booking.tracking) return booking;
  return { ...booking, tracking: { stage: 0, containerNumber, latestEta: booking.sailing.eta } };
}

export function advanceStage(booking: Booking): Booking {
  if (!booking.tracking) return booking;
  const stages = stagesFor(booking.sailing.direct);
  const next = Math.min(booking.tracking.stage + 1, stages.length - 1);
  if (next === booking.tracking.stage) return booking;
  // Demo: a transshipment adds one day to the latest ETA.
  const delayed = stages[next] === "Transshipment";
  return {
    ...booking,
    tracking: {
      ...booking.tracking,
      stage: next,
      latestEta: delayed ? addDaysISO(booking.tracking.latestEta, 1) : booking.tracking.latestEta,
    },
  };
}

export function pendingDocuments(booking: Pick<Booking, "documents">): string[] {
  return DOC_KEYS.filter((key) => !booking.documents[key].fileName).map((key) => DOCUMENT_LABELS[key]);
}
