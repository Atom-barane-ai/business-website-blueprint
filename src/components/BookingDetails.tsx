import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { movementLabel, portName } from "@/data/ports";
import { containerLabel } from "@/data/rates";
import { fmtDate, fmtMoney } from "@/lib/format";
import { computePrice } from "@/lib/pricing";
import { DOC_KEYS, DOCUMENT_LABELS } from "@/lib/tracking";
import type { Booking } from "@/lib/types";

type Details = Pick<Booking, "movement" | "sailing" | "containerType" | "quantity" | "cargo" | "receiver" | "documents">;
type EditTarget = "/book/price" | "/book/cargo" | "/book/receiver" | "/book/documents";

function Section({ title, editTo, children }: { title: string; editTo?: EditTarget | undefined; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-foreground">{title}</h2>
        {editTo ? (
          <Link
            to={editTo}
            aria-label={`Edit ${title.toLowerCase()}`}
            className="flex h-11 items-center rounded-lg px-3 text-sm font-bold text-primary underline underline-offset-4 hover:bg-accent"
          >
            Edit
          </Link>
        ) : null}
      </div>
      <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">{children}</dl>
    </section>
  );
}

function Item({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? "min-w-0 sm:col-span-2" : "min-w-0"}>
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 break-words text-base font-medium text-foreground">{value || "-"}</dd>
    </div>
  );
}

export function BookingDetails({ details, editable = false }: { details: Details; editable?: boolean }) {
  const { sailing, cargo, receiver, documents } = details;
  const price = computePrice(details);
  const edit = (to: EditTarget) => (editable ? to : undefined);
  return (
    <div className="space-y-4">
      <Section title="Sailing and price" editTo={edit("/book/price")}>
        <Item label="Route" value={`${portName(sailing.pol)} to ${portName(sailing.pod)}`} />
        <Item label="Movement type" value={movementLabel(details.movement)} />
        <Item label="Carrier" value={sailing.carrier} />
        <Item label="Vessel and voyage" value={`${sailing.vessel} / ${sailing.voyage}`} />
        <Item label="ETD" value={fmtDate(sailing.etd)} />
        <Item label="ETA" value={fmtDate(sailing.eta)} />
        <Item label="Containers" value={`${details.quantity} x ${containerLabel(details.containerType)}`} />
        <Item label="Indicative total" value={fmtMoney(price.total, price.currency)} />
      </Section>
      <Section title="Cargo details" editTo={edit("/book/cargo")}>
        <Item label="Commodity" value={cargo.commodity} />
        <Item label="Packaging" value={cargo.packages ? `${cargo.packages} ${cargo.packaging}` : cargo.packaging} />
        <Item label="Net weight" value={cargo.netWeight ? `${cargo.netWeight} kg` : ""} />
        <Item label="Gross weight" value={cargo.grossWeight ? `${cargo.grossWeight} kg` : ""} />
        <Item label="Temperature" value={cargo.temperature ? `${cargo.temperature} °C` : ""} />
        <Item label="Ventilation" value={cargo.ventilation} />
        {cargo.remarks ? <Item label="Remarks" value={cargo.remarks} wide /> : null}
      </Section>
      <Section title="Receiver" editTo={edit("/book/receiver")}>
        <Item label="Consignee" value={receiver.consigneeName} />
        <Item label="Country" value={receiver.country} />
        <Item label="Address" value={receiver.address} wide />
        <Item label="Contact person" value={receiver.contactPerson} />
        <Item label="Phone" value={receiver.phone} />
        <Item label="Email" value={receiver.email} />
        <Item label="Notify party" value={receiver.notifyParty} />
      </Section>
      <Section title="Documents" editTo={edit("/book/documents")}>
        {DOC_KEYS.map((key) => (
          <Item
            key={key}
            label={DOCUMENT_LABELS[key]}
            value={documents[key].fileName || (documents[key].later ? "Upload later" : "Not provided")}
          />
        ))}
      </Section>
    </div>
  );
}
