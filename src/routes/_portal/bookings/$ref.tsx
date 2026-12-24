import { Link, createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, MapPinned } from "lucide-react";
import { BookingDetails } from "@/components/BookingDetails";
import { BookingNotFound } from "@/components/BookingNotFound";
import { StatusBadge } from "@/components/StatusBadge";
import { DemoBox } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { fmtDate, pageHead } from "@/lib/format";
import { bookingsStore, saveBooking, useStore } from "@/lib/store";
import { bookingStatus, canTrack, confirmBooking } from "@/lib/tracking";
import type { Booking } from "@/lib/types";

export const Route = createFileRoute("/_portal/bookings/$ref")({
  validateSearch: (search: Record<string, unknown>): { submitted?: boolean } => (search["submitted"] === true ? { submitted: true } : {}),
  head: () => ({ meta: [...pageHead("Booking", "Booking reference, status and details.").meta, { name: "robots", content: "noindex" }] }),
  component: BookingPage,
});

function newContainerNumber(booking: Booking): string {
  const digits = String(100000 + Math.floor(Math.random() * 900000));
  return `${booking.sailing.carrierCode} ${digits} ${Math.floor(Math.random() * 10)}`;
}

function BookingPage() {
  const { ref } = Route.useParams();
  const { submitted } = Route.useSearch();
  const booking = useStore(bookingsStore).find((b) => b.ref === ref);
  if (!booking) return <BookingNotFound reference={ref} />;
  const status = bookingStatus(booking);

  return (
    <div className="mx-auto max-w-3xl">
      <section className="rounded-2xl border border-border bg-card p-5 text-center shadow-card sm:p-8">
        {submitted ? (
          <>
            <CheckCircle2 className="mx-auto size-12 text-primary" aria-hidden />
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">Booking request sent</h1>
            <p className="mt-1.5 text-base text-muted-foreground">We will confirm your booking shortly.</p>
          </>
        ) : (
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">Booking details</h1>
        )}
        <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Booking reference</p>
        <p data-testid="booking-ref" className="text-2xl font-extrabold text-primary">
          {booking.ref}
        </p>
        <div className="mt-3 flex items-center justify-center gap-2">
          <span className="text-sm font-semibold text-muted-foreground">Status</span>
          <StatusBadge status={status} />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Requested on {fmtDate(booking.createdAt)}</p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          {canTrack(booking) ? (
            <Button asChild variant="action" size="tap">
              <Link to="/bookings/$ref/tracking" params={{ ref: booking.ref }}>
                <MapPinned aria-hidden />
                Track shipment
              </Link>
            </Button>
          ) : (
            <p className="rounded-lg bg-muted px-4 py-3 text-sm font-medium text-muted-foreground">Tracking opens once the booking is confirmed.</p>
          )}
          <Button asChild variant="outline" size="tap">
            <Link to="/bookings">My Bookings</Link>
          </Button>
        </div>
      </section>

      {status === "Requested" ? (
        <div className="mt-4">
          <DemoBox>
            <p className="mb-3 text-sm text-warning-foreground">In real use the freight forwarder confirms the booking. Use this button to show it in the demo.</p>
            <Button variant="default" size="tap" className="w-full sm:w-auto" onClick={() => saveBooking(confirmBooking(booking, newContainerNumber(booking)))}>
              Demo: confirm booking
            </Button>
          </DemoBox>
        </div>
      ) : null}

      <div className="mt-4">
        <BookingDetails details={booking} />
      </div>
    </div>
  );
}
