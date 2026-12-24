import type { ContainerType } from "@/lib/types";

// Placeholder charges in USD for the demo.
export const CURRENCY = "USD";

export const CONTAINER_TYPES: { value: ContainerType; label: string }[] = [
  { value: "20RF", label: "20' reefer" },
  { value: "40HR", label: "40' high-cube reefer" },
];

export const LOCAL_CHARGES: Record<ContainerType, { terminalHandling: number; reeferPlugIn: number }> = {
  "20RF": { terminalHandling: 180, reeferPlugIn: 80 },
  "40HR": { terminalHandling: 240, reeferPlugIn: 100 },
};

export const DOOR_PICKUP_PER_CONTAINER = 180;
export const DOCUMENTATION_FEE_PER_BOOKING = 75;

export function containerLabel(type: ContainerType): string {
  return CONTAINER_TYPES.find((c) => c.value === type)?.label ?? type;
}
