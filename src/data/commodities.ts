// Placeholder set temperatures in °C for the demo.
export const COMMODITIES = [
  { name: "Mango", temperature: 13 },
  { name: "Grapes", temperature: 0 },
  { name: "Pomegranate", temperature: 5 },
  { name: "Banana", temperature: 13.5 },
  { name: "Orange", temperature: 6 },
  { name: "Lime", temperature: 10 },
  { name: "Papaya", temperature: 10 },
  { name: "Pineapple", temperature: 8 },
  { name: "Guava", temperature: 8 },
  { name: "Watermelon", temperature: 10 },
];

export const PACKAGING_TYPES = ["Cartons", "Crates", "Pallets", "Bins", "Bags"];

export const VENTILATION_OPTIONS = ["Closed", "10 CBM/h", "15 CBM/h", "25 CBM/h", "40 CBM/h"];

export function defaultTemperature(commodity: string): string {
  const match = COMMODITIES.find((c) => c.name === commodity);
  return match ? String(match.temperature) : "";
}
