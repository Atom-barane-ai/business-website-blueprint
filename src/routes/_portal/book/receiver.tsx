import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ErrorSummary, StepActions } from "@/components/StepActions";
import { PageHeading, SelectField, TextField } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/format";
import { draftStore, receiversStore, updateDraft, useStore } from "@/lib/store";
import type { ReceiverForm } from "@/lib/types";
import { hasErrors, validateReceiver } from "@/lib/validation";

export const Route = createFileRoute("/_portal/book/receiver")({
  head: () => pageHead("Receiver", "Consignee and notify party for your reefer booking."),
  component: ReceiverPage,
});

function ReceiverPage() {
  const draft = useStore(draftStore);
  const saved = useStore(receiversStore);
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  if (!draft) return null;
  const receiver = draft.receiver;
  const errors = submitted ? validateReceiver(receiver) : {};
  const set = (patch: Partial<ReceiverForm>) => updateDraft({ receiver: { ...receiver, ...patch } });
  const savedMatch = saved.find((r) => r.consigneeName === receiver.consigneeName)?.consigneeName ?? "";

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors(validateReceiver(receiver))) return;
    void navigate({ to: "/book/documents" });
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <PageHeading title="Receiver" description="Who receives the cargo at the destination?" />
      <div className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-6">
        {saved.length > 0 ? (
          <SelectField
            id="savedReceiver"
            label="Use a saved receiver"
            value={savedMatch}
            onChange={(name) => {
              const match = saved.find((r) => r.consigneeName === name);
              if (match) updateDraft({ receiver: match });
            }}
            options={saved.map((r) => ({ value: r.consigneeName, label: `${r.consigneeName}, ${r.country}` }))}
            placeholder="Pick a saved receiver"
            className="mb-5 border-b border-border pb-5"
          />
        ) : null}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField id="consigneeName" label="Consignee name" value={receiver.consigneeName} onChange={(consigneeName) => set({ consigneeName })} error={errors.consigneeName} />
          <TextField id="country" label="Country" value={receiver.country} onChange={(country) => set({ country })} error={errors.country} autoComplete="country-name" />
          <TextField id="address" label="Address" value={receiver.address} onChange={(address) => set({ address })} error={errors.address} className="sm:col-span-2" />
          <TextField id="contactPerson" label="Contact person" value={receiver.contactPerson} onChange={(contactPerson) => set({ contactPerson })} error={errors.contactPerson} />
          <TextField id="phone" label="Phone" type="tel" inputMode="tel" value={receiver.phone} onChange={(phone) => set({ phone })} error={errors.phone} />
          <TextField id="receiverEmail" label="Email" type="email" inputMode="email" value={receiver.email} onChange={(email) => set({ email })} error={errors.email} />
          <TextField id="notifyParty" label="Notify party" value={receiver.notifyParty} onChange={(notifyParty) => set({ notifyParty })} error={errors.notifyParty} hint='Write "Same as consignee" if it is the same.' />
        </div>
        <ErrorSummary show={hasErrors(errors)} />
      </div>
      <StepActions backTo="/book/cargo">
        <Button type="submit" variant="action" size="tap">
          Continue to documents
        </Button>
      </StepActions>
    </form>
  );
}
