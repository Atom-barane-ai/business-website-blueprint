import { addDays } from "date-fns";
import { toISO } from "@/lib/format";
import type { Sailing, SortKey } from "@/lib/types";
import { CARRIERS } from "./carriers";
import { POD, POL } from "./ports";

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function at<T>(list: T[], index: number): T {
  const value = list[index % list.length];
  if (value === undefined) throw new Error("Empty list");
  return value;
}

/** 3 to 5 sailings for a route, the same for the same route, dated relative to `today`. */
export function generateSailings(pol: string, pod: string, today: Date): Sailing[] {
  const from = POL.find((p) => p.code === pol);
  const to = POD.find((p) => p.code === pod);
  if (!from || !to) return [];

  const rand = seeded(hash(pol + pod));
  const count = 3 + Math.floor(rand() * 3);
  const firstCarrier = Math.floor(rand() * CARRIERS.length);
  let offset = 5 + Math.floor(rand() * 4);
  const sailings: Sailing[] = [];

  for (let i = 0; i < count; i++) {
    const carrier = at(CARRIERS, firstCarrier + i);
    const direct = rand() > 0.4;
    const transitDays = to.baseTransit + Math.floor(rand() * 4) + (direct ? 0 : 4 + Math.floor(rand() * 3));
    const etd = addDays(today, offset);
    const freight20 = Math.round((to.baseFreight * (0.9 + rand() * 0.25) - (direct ? 0 : 80)) / 10) * 10;
    sailings.push({
      id: `${pol}-${pod}-${i + 1}`,
      pol,
      pod,
      carrier: carrier.name,
      carrierCode: carrier.code,
      vessel: at(carrier.vessels, Math.floor(rand() * carrier.vessels.length)),
      voyage: `${100 + Math.floor(rand() * 900)}${to.code === "SGSIN" ? "E" : "W"}`,
      service: at(carrier.services, Math.floor(rand() * carrier.services.length)),
      etd: toISO(etd),
      eta: toISO(addDays(etd, transitDays)),
      portCutoff: toISO(addDays(etd, -2)),
      bookingCutoff: toISO(addDays(etd, -4)),
      transitDays,
      direct,
      transshipmentPort: direct ? null : to.transshipmentPort,
      freight20,
      freight40: Math.round((freight20 * 1.45) / 10) * 10,
      rateValidUntil: toISO(addDays(today, 14)),
    });
    offset += 4 + Math.floor(rand() * 4);
  }
  return sailings;
}

/** Sailings the cargo can still make: the port cut-off is on or after the cargo-ready date. */
export function searchSailings(pol: string, pod: string, readyDate: string, today: Date): Sailing[] {
  return generateSailings(pol, pod, today).filter((s) => !readyDate || s.portCutoff >= readyDate);
}

export function sortSailings(sailings: Sailing[], sort: SortKey): Sailing[] {
  const list = [...sailings];
  if (sort === "fastest") return list.sort((a, b) => a.transitDays - b.transitDays || a.etd.localeCompare(b.etd));
  if (sort === "cheapest") return list.sort((a, b) => a.freight40 - b.freight40 || a.etd.localeCompare(b.etd));
  return list.sort((a, b) => a.etd.localeCompare(b.etd));
}
