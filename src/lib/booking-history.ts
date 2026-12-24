/** Illustrative six-month history reproduced from the owner's chart reference. */
export const HISTORY_DESTINATIONS = [
  { name: "Jebel Ali", color: "var(--destination-gulf)", containers: [4, 3, 3, 5, 4, 1], freight: 41023 },
  { name: "Rotterdam", color: "var(--destination-europe)", containers: [5, 3, 3, 3, 3, 2], freight: 99865 },
  { name: "London Gateway", color: "var(--destination-uk)", containers: [2, 2, 2, 2, 2, 1], freight: 58975 },
  { name: "Singapore", color: "var(--destination-asia)", containers: [2, 2, 2, 2, 2, 0], freight: 18972 },
  { name: "Dammam", color: "var(--destination-saudi)", containers: [4, 2, 4, 3, 1, 0], freight: 33855 },
];
export const HISTORY_MONTHS = ["Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];
export type HistoryMetric = "containers" | "freight";

export function historySummary() {
  return HISTORY_DESTINATIONS.map((destination) => {
    const containers = destination.containers.reduce((sum, value) => sum + value, 0);
    return { ...destination, totalContainers: containers, average: Math.round(destination.freight / containers) };
  }).sort((a, b) => b.totalContainers - a.totalContainers);
}

export function historyValue(destination: (typeof HISTORY_DESTINATIONS)[number], month: number, metric: HistoryMetric) {
  const containers = destination.containers[month] ?? 0;
  const total = destination.containers.reduce((sum, value) => sum + value, 0);
  return metric === "containers" ? containers : containers * destination.freight / total;
}