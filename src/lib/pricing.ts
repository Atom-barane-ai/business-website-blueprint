import { CURRENCY, DOCUMENTATION_FEE_PER_BOOKING, DOOR_PICKUP_PER_CONTAINER, LOCAL_CHARGES } from "@/data/rates";
import type { ContainerType, MovementType, Sailing } from "./types";

export interface PriceInput {
  sailing: Pick<Sailing, "freight20" | "freight40">;
  containerType: ContainerType;
  quantity: number;
  movement: MovementType;
}

export interface PriceLine {
  label: string;
  amount: number;
}

export interface Price {
  currency: string;
  freightPerContainer: number;
  freight: number;
  localLines: PriceLine[];
  local: number;
  total: number;
}

export function computePrice({ sailing, containerType, quantity, movement }: PriceInput): Price {
  const freightPerContainer = containerType === "20RF" ? sailing.freight20 : sailing.freight40;
  const charges = LOCAL_CHARGES[containerType];
  const localLines: PriceLine[] = [
    { label: "Origin terminal handling", amount: charges.terminalHandling * quantity },
    { label: "Reefer plug-in and monitoring", amount: charges.reeferPlugIn * quantity },
  ];
  if (movement === "d2p") {
    localLines.push({ label: "Door pickup", amount: DOOR_PICKUP_PER_CONTAINER * quantity });
  }
  localLines.push({ label: "Documentation fee", amount: DOCUMENTATION_FEE_PER_BOOKING });
  const freight = freightPerContainer * quantity;
  const local = localLines.reduce((sum, line) => sum + line.amount, 0);
  return { currency: CURRENCY, freightPerContainer, freight, localLines, local, total: freight + local };
}
