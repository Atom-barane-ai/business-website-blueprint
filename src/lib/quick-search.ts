import { addDays, format } from "date-fns";

export const QUICK_SEARCHES = [
  { pol: "INNSA", pod: "NLRTM", description: "Grapes to Europe" },
  { pol: "INMUN", pod: "AEJEA", description: "Mangoes to the Gulf" },
  { pol: "INMAA", pod: "SGSIN", description: "Bananas to Singapore" },
  { pol: "INTUT", pod: "SADMM", description: "Limes to Saudi Arabia" },
];

export function quickSearchParams(pol: string, pod: string, today: Date) {
  return { pol, pod, movement: "p2p" as const, date: format(addDays(today, 2), "yyyy-MM-dd") };
}