import type { ReceiverForm } from "@/lib/types";

// Made-up receivers for the demo.
export const SAVED_RECEIVERS: ReceiverForm[] = [
  {
    consigneeName: "Al Noor Fresh Trading LLC",
    address: "Warehouse 14, Al Aweer Fruit and Vegetable Market, Dubai",
    country: "United Arab Emirates",
    contactPerson: "Yusuf Rahman",
    phone: "+971 4 555 0142",
    email: "imports@alnoorfresh.example",
    notifyParty: "Same as consignee",
  },
  {
    consigneeName: "Van Dijk Tropical Fruit B.V.",
    address: "Marconistraat 19, 3029 AE Rotterdam",
    country: "Netherlands",
    contactPerson: "Sanne de Vries",
    phone: "+31 10 555 0178",
    email: "logistics@vandijktropical.example",
    notifyParty: "Rijnmond Customs Brokers B.V., Rotterdam",
  },
];
