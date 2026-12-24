export interface LoadPort {
  code: string;
  name: string;
}

export interface DischargePort extends LoadPort {
  country: string;
  baseTransit: number;
  baseFreight: number;
  transshipmentPort: string;
}

export const POL: LoadPort[] = [
  { code: "INNSA", name: "Nhava Sheva" },
  { code: "INMUN", name: "Mundra" },
  { code: "INMAA", name: "Chennai" },
  { code: "INCOK", name: "Cochin" },
  { code: "INTUT", name: "Tuticorin" },
];

// Transit days and freight are placeholder values for the demo.
export const POD: DischargePort[] = [
  { code: "AEJEA", name: "Jebel Ali", country: "United Arab Emirates", baseTransit: 4, baseFreight: 900, transshipmentPort: "Khor Fakkan" },
  { code: "NLRTM", name: "Rotterdam", country: "Netherlands", baseTransit: 22, baseFreight: 2600, transshipmentPort: "Salalah" },
  { code: "GBLGP", name: "London Gateway", country: "United Kingdom", baseTransit: 24, baseFreight: 2750, transshipmentPort: "Tanger Med" },
  { code: "SGSIN", name: "Singapore", country: "Singapore", baseTransit: 8, baseFreight: 1300, transshipmentPort: "Colombo" },
  { code: "SADMM", name: "Dammam", country: "Saudi Arabia", baseTransit: 7, baseFreight: 1150, transshipmentPort: "Jebel Ali" },
];

export const MOVEMENT_TYPES = [
  { value: "p2p", label: "Port to port" },
  { value: "d2p", label: "Door to port" },
] as const;

export function portName(code: string): string {
  return [...POL, ...POD].find((p) => p.code === code)?.name ?? code;
}

export function movementLabel(value: string): string {
  return MOVEMENT_TYPES.find((m) => m.value === value)?.label ?? value;
}
