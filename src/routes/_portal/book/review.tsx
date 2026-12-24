import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { BookingDetails } from "@/components/BookingDetails";
import { StepActions } from "@/components/StepActions";
import { PageHeading } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { pageHead, toISO } from "@/lib/format";
import { draftStore, rememberReceiver, saveBooking, updateDraft, useStore } from "@/lib/store";
import type { Booking } from "@/lib/types";
import { hasErrors, validateCargo, validateDocuments, validateReceiver } from "@/lib/validation";

export const Route = createFileRoute("/_portal/book/review")({
  head: () => pageHead("Review booking", "Check your reefer booking details before you submit."),
  component: ReviewPage,
});

function newReference(now: Date): string {
  const stamp = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}`;
  return `FR-${stamp}-${String(1000 + Math.floor(Math.random() * 9000))}`;
}

function ReviewPage() {
  const draft = useStore(draftStore);
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  if (!draft) return null;

  const missing: { label: string; to: "/book/cargo" | "/book/receiver" | "/book/documents" }[] = [];
  if (hasErrors(validateCargo(draft.cargo))) missing.push({ label: "Cargo details", to: "/book/cargo" });
  if (hasErrors(validateReceiver(draft.receiver))) missing.push({ label: "Receiver", to: "/book/receiver" });
  if (hasErrors(validateDocuments(draft.documents))) missing.push({ label: "Documents", to: "/book/documents" });

  async function onSubmit() {
    setSubmitted(true);
    if (!draft || missing.length > 0 || !draft.termsAccepted) return;
    setSending(true);
    const now = new Date();
    const booking: Booking = {
      ref: newReference(now),
      createdAt: toISO(now),
      movement: draft.movement,
      sailing: draft.sailing,
      containerType: draft.containerType,
      quantity: draft.quantity,
      cargo: draft.cargo,
      receiver: draft.receiver,
      documents: draft.documents,
      tracking: null,
    };
    saveBooking(booking);
    rememberReceiver(draft.receiver);
    await navigate({ to: "/bookings/$ref", params: { ref: booking.ref }, search: { submitted: true } });
    draftStore.set(null);
  }

  return (
    <div>
      <PageHeading title="Review your booking" description="Check everything, then submit your booking request." />

      {missing.length > 0 ? (
        <div role="alert" className="mb-4 rounded-xl bg-destructive/10 p-4 text-sm font-semibold text-destructive">
          Some details are missing. Please complete:{" "}
          {missing.map((item, index) => (
            <span key={item.to}>
              {index > 0 ? ", " : ""}
              <Link to={item.to} className="underline underline-offset-4">
                {item.label}
              </Link>
            </span>
          ))}
          .
        </div>
      ) : null}

      <BookingDetails details={draft} editable />

      <div className="mt-4 rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5">
        <label htmlFor="terms" className="flex min-h-12 cursor-pointer items-center gap-3 text-base font-medium text-foreground">
          <Checkbox id="terms" checked={draft.termsAccepted} onCheckedChange={(checked) => updateDraft({ termsAccepted: checked === true })} className="size-5 shrink-0" />
          <span>I accept the booking terms and confirm the details are correct.</span>
        </label>
        {submitted && !draft.termsAccepted ? <p className="mt-2 text-sm font-medium text-destructive">Please accept the terms to submit.</p> : null}
      </div>

      <StepActions backTo="/book/documents">
        <Button variant="action" size="tap" onClick={() => void onSubmit()} disabled={sending}>
          Submit booking
        </Button>
      </StepActions>
    </div>
  );
}
