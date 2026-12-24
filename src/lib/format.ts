import { addDays, format, parseISO } from "date-fns";

export function toISO(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function addDaysISO(iso: string, days: number): string {
  return toISO(addDays(parseISO(iso), days));
}

export function fmtDate(iso: string): string {
  if (!iso) return "-";
  return format(parseISO(iso), "d MMM yyyy");
}

export function fmtMoney(amount: number, currency = "USD"): string {
  return `${currency} ${new Intl.NumberFormat("en-US").format(amount)}`;
}

export function pageHead(title: string, description: string) {
  const full = `${title} | FreshReefer`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
