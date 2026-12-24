export type MovementType = "p2p" | "d2p";
export type ContainerType = "20RF" | "40HR";
export type SortKey = "earliest" | "fastest" | "cheapest";

export interface SearchForm {
  pol: string;
  pod: string;
  movement: MovementType | "";
  readyDate: string;
}

export interface Sailing {
  id: string;
  pol: string;
  pod: string;
  carrier: string;
  carrierCode: string;
  vessel: string;
  voyage: string;
  service: string;
  etd: string;
  eta: string;
  portCutoff: string;
  bookingCutoff: string;
  transitDays: number;
  direct: boolean;
  transshipmentPort: string | null;
  freight20: number;
  freight40: number;
  rateValidUntil: string;
}

export interface CargoForm {
  commodity: string;
  packaging: string;
  packages: string;
  netWeight: string;
  grossWeight: string;
  temperature: string;
  ventilation: string;
  remarks: string;
}

export interface ReceiverForm {
  consigneeName: string;
  address: string;
  country: string;
  contactPerson: string;
  phone: string;
  email: string;
  notifyParty: string;
}

export type DocKey = "invoice" | "packingList" | "phyto" | "coo";

export interface DocState {
  fileName: string;
  later: boolean;
}

export type Documents = Record<DocKey, DocState>;

export interface Draft {
  movement: MovementType;
  readyDate: string;
  sailing: Sailing;
  containerType: ContainerType;
  quantity: number;
  cargo: CargoForm;
  receiver: ReceiverForm;
  documents: Documents;
  termsAccepted: boolean;
}

export type BookingStatus = "Requested" | "Confirmed" | "In transit" | "Delivered";

export interface Tracking {
  stage: number;
  containerNumber: string;
  latestEta: string;
}

export interface Booking {
  ref: string;
  createdAt: string;
  movement: MovementType;
  sailing: Sailing;
  containerType: ContainerType;
  quantity: number;
  cargo: CargoForm;
  receiver: ReceiverForm;
  documents: Documents;
  tracking: Tracking | null;
}

export interface User {
  email: string;
}
