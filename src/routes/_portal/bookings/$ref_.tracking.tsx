import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { BookingNotFound } from "@/components/BookingNotFound";
import { StatusBadge } from "@/components/StatusBadge";
import { TrackingTimeline } from "@/components/TrackingTimeline";
import { DemoBox, PageHeading } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { portName } from "@/data/ports";
import { fmtDate, pageHead } from "@/lib/format";
import { bookingsStore, saveBooking, useStore } from "@/lib/store";
import { advanceStage, bookingStatus, pendingDocuments, stagesFor } from "@/lib/tracking";

export const Route = createFileRoute("/_portal/bookings/$ref_/tracking")({
  head: () => ({ meta: [...pageHead("Tracking", "Shipment timeline, container, ETA and pending documents.").meta, { name: "robots", content: "noindex" }] }),
  component: TrackingPage,
});

function TrackingPage() {
  const { ref } = Route.useParams();
  const navigate = useNavigate();
  const booking = useStore(bookingsStore).find((b) => b.ref === ref);
  const locked = booking !== undefined && booking.tracking === null;

  // Tracking is available only once the booking is confirmed.
  useEffect(() => {
    if (locked) void navigate({ to: "/bookings/$ref", params: { ref }, replace: true });
  }, [locked, navigate, ref]);

  if (!booking) return <BookingNotFound reference={ref} />;
  if (!booking.tracking) return null;

  const { sailing, tracking } = booking;
  const stages = stagesFor(sailing.direct);
  const finished = tracking.stage >= stages.length - 1;
  const pending = pendingDocuments(booking);
  const etaChanged = tracking.latestEta !== sailing.eta;

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/bookings/$ref" params={{ ref }} className="mb-3 inline-flex h-11 items-center gap-2 rounded-lg pr-3 text-sm font-bold text-primary hover:underline">
        <ArrowLeft className="size-4" aria-hidden />
        Back to booking
      </Link>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <PageHeading title={`Tracking ${booking.ref}`} description={`${portName(sailing.pol)} to ${portName(sailing.pod)}, ${booking.cargo.commodity}`} />
        <StatusBadge status={bookingStatus(booking)} />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-6">
          <h2 className="mb-4 text-lg font-bold text-foreground">Shipment timeline</h2>
          <TrackingTimeline stages={stages} current={tracking.stage} />
        </section>

        <div className="space-y-4">
          <section className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-6">
            <h2 className="mb-3 text-lg font-bold text-foreground">Shipment details</h2>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
              <Info label="Container number" value={tracking.containerNumber} />
              <Info label="Set temperature" value={`${booking.cargo.temperature} °C`} />
              <Info label="Vessel" value={`${sailing.vessel} / ${sailing.voyage}`} />
              <Info label="Carrier" value={sailing.carrier} />
              <Info label="Original ETA" value={fmtDate(sailing.eta)} />
              <Info label="Latest ETA" value={fmtDate(tracking.latestEta)} highlight={etaChanged} />
            </dl>
          </section>

          <section className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-6">
            <h2 className="mb-3 text-lg font-bold text-foreground">Pending documents</h2>
            {pending.length === 0 ? (
              <p className="text-base text-muted-foreground">All documents received.</p>
            ) : (
              <ul className="space-y-2">
                {pending.map((name) => (
                  <li key={name} className="rounded-lg bg-warning px-3 py-2 text-sm font-semibold text-warning-foreground">
                    {name}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <DemoBox>
            <p className="mb-3 text-sm text-warning-foreground">{finished ? "The shipment has been delivered." : "Move the shipment to its next stage to show how tracking updates."}</p>
            <Button variant="default" size="tap" className="w-full sm:w-auto" disabled={finished} onClick={() => saveBooking(advanceStage(booking))}>
              Demo: next stage
            </Button>
          </DemoBox>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className={highlight ? "mt-0.5 break-words text-base font-bold text-warning-foreground" : "mt-0.5 break-words text-base font-semibold text-foreground"}>{value}</dd>
    </div>
  );
}
