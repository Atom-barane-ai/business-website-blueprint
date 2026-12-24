import { addDays } from "date-fns";
import { addDaysISO, toISO } from "@/lib/format";
import { stagesFor } from "@/lib/tracking";
import type { Booking, Documents, Sailing } from "@/lib/types";
import { SAVED_RECEIVERS } from "./savedReceivers";
import { generateSailings } from "./schedules";

function firstSailing(pol: string, pod: string, base: Date): Sailing {
  const sailing = generateSailings(pol, pod, base)[0];
  if (!sailing) throw new Error("No sailing for sample booking");
  return sailing;
}

function docs(pending: boolean): Documents {
  return {
    invoice: { fileName: "commercial-invoice.pdf", later: false },
    packingList: { fileName: "packing-list.pdf", later: false },
    phyto: pending ? { fileName: "", later: true } : { fileName: "phyto-certificate.pdf", later: false },
    coo: pending ? { fileName: "", later: true } : { fileName: "certificate-of-origin.pdf", later: false },
  };
}

/** Three sample bookings in different statuses, dated relative to `today`. */
export function buildSampleBookings(today: Date): Booking[] {
  const [dubai, rotterdam] = SAVED_RECEIVERS;
  if (!dubai || !rotterdam) return [];

  const requested = firstSailing("INNSA", "AEJEA", today);
  const inTransit: Sailing = {
    ...firstSailing("INCOK", "NLRTM", addDays(today, -14)),
    direct: false,
    transshipmentPort: "Salalah",
  };
  const delivered: Sailing = { ...firstSailing("INMUN", "SADMM", addDays(today, -40)), direct: true, transshipmentPort: null };

  return [
    {
      ref: "FR-2412-1043",
      createdAt: toISO(addDays(today, -1)),
      movement: "p2p",
      sailing: requested,
      containerType: "40HR",
      quantity: 2,
      cargo: { commodity: "Grapes", packaging: "Cartons", packages: "4800", netWeight: "38400", grossWeight: "42200", temperature: "0", ventilation: "15 CBM/h", remarks: "" },
      receiver: dubai,
      documents: docs(true),
      tracking: null,
    },
    {
      ref: "FR-2412-0871",
      createdAt: toISO(addDays(today, -16)),
      movement: "d2p",
      sailing: inTransit,
      containerType: "40HR",
      quantity: 1,
      cargo: { commodity: "Banana", packaging: "Cartons", packages: "1080", netWeight: "19600", grossWeight: "21400", temperature: "13.5", ventilation: "25 CBM/h", remarks: "Controlled atmosphere not required." },
      receiver: rotterdam,
      documents: docs(true),
      tracking: { stage: stagesFor(false).indexOf("Departed"), containerNumber: "MRDU 482913 7", latestEta: addDaysISO(inTransit.eta, 2) },
    },
    {
      ref: "FR-2411-0412",
      createdAt: toISO(addDays(today, -42)),
      movement: "p2p",
      sailing: delivered,
      containerType: "20RF",
      quantity: 1,
      cargo: { commodity: "Pomegranate", packaging: "Crates", packages: "1900", netWeight: "9500", grossWeight: "10600", temperature: "5", ventilation: "10 CBM/h", remarks: "" },
      receiver: { ...dubai, consigneeName: "Eastern Province Fruits Co.", address: "Second Industrial City, Dammam", country: "Saudi Arabia", contactPerson: "Faisal Al Harbi", phone: "+966 13 555 0119", email: "ops@epfruits.example" },
      documents: docs(false),
      tracking: { stage: stagesFor(true).length - 1, containerNumber: "ISSU 305128 4", latestEta: delivered.eta },
    },
  ];
}

/** Update only the unchanged legacy demo shipment; keep visitor-created bookings and tracking edits. */
export function upgradeSampleDelay(bookings: Booking[]): Booking[] {
  return bookings.map((booking) => {
    const tracking = booking.tracking;
    if (booking.ref !== "FR-2412-0871" || !tracking || tracking.containerNumber !== "MRDU 482913 7" || tracking.stage !== stagesFor(false).indexOf("Departed") || tracking.latestEta !== booking.sailing.eta) return booking;
    return { ...booking, tracking: { ...tracking, latestEta: addDaysISO(booking.sailing.eta, 2) } };
  });
}
