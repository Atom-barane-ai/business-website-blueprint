import type { CargoForm, DocKey, Documents, ReceiverForm, SearchForm } from "./types";
import { DOC_KEYS } from "./tracking";

export type Errors<T> = Partial<Record<keyof T, string>>;

function positive(value: string): boolean {
  const n = Number(value);
  return value.trim() !== "" && Number.isFinite(n) && n > 0;
}

export function validateLogin(email: string, password: string): Errors<{ email: string; password: string }> {
  const errors: Errors<{ email: string; password: string }> = {};
  if (!email.trim()) errors.email = "Enter your email";
  if (!password.trim()) errors.password = "Enter your password";
  return errors;
}

export function validateSearchForm(form: SearchForm): Errors<SearchForm> {
  const errors: Errors<SearchForm> = {};
  if (!form.pol) errors.pol = "Choose a port of loading";
  if (!form.pod) errors.pod = "Choose a port of discharge";
  if (!form.movement) errors.movement = "Choose a movement type";
  if (!form.readyDate) errors.readyDate = "Choose the cargo-ready date";
  return errors;
}

export function validateCargo(cargo: CargoForm): Errors<CargoForm> {
  const errors: Errors<CargoForm> = {};
  if (!cargo.commodity) errors.commodity = "Choose a commodity";
  if (!cargo.packaging) errors.packaging = "Choose a packaging type";
  if (!positive(cargo.packages) || !Number.isInteger(Number(cargo.packages))) {
    errors.packages = "Enter the number of packages";
  }
  if (!positive(cargo.netWeight)) errors.netWeight = "Enter the net weight in kg";
  if (!positive(cargo.grossWeight)) errors.grossWeight = "Enter the gross weight in kg";
  else if (positive(cargo.netWeight) && Number(cargo.grossWeight) < Number(cargo.netWeight)) {
    errors.grossWeight = "Gross weight cannot be less than net weight";
  }
  const temp = Number(cargo.temperature);
  if (cargo.temperature.trim() === "" || !Number.isFinite(temp)) errors.temperature = "Enter the temperature";
  else if (temp < -30 || temp > 30) errors.temperature = "Enter a temperature between -30 and 30 °C";
  if (!cargo.ventilation) errors.ventilation = "Choose a ventilation setting";
  return errors;
}

export function validateReceiver(receiver: ReceiverForm): Errors<ReceiverForm> {
  const errors: Errors<ReceiverForm> = {};
  if (!receiver.consigneeName.trim()) errors.consigneeName = "Enter the consignee name";
  if (!receiver.address.trim()) errors.address = "Enter the address";
  if (!receiver.country.trim()) errors.country = "Enter the country";
  if (!receiver.contactPerson.trim()) errors.contactPerson = "Enter a contact person";
  if (receiver.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a phone number";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(receiver.email.trim())) errors.email = "Enter a valid email";
  if (!receiver.notifyParty.trim()) errors.notifyParty = "Enter the notify party";
  return errors;
}

/** Each document needs a file or "Upload later". */
export function validateDocuments(documents: Documents): Partial<Record<DocKey, string>> {
  const errors: Partial<Record<DocKey, string>> = {};
  for (const key of DOC_KEYS) {
    const doc = documents[key];
    if (!doc.fileName && !doc.later) errors[key] = "Choose a file or tick Upload later";
  }
  return errors;
}

export function hasErrors(errors: object): boolean {
  return Object.keys(errors).length > 0;
}
