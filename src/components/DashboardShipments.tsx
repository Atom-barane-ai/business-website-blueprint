import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { portName } from "@/data/ports";
import { delayAlerts } from "@/lib/dashboard-alerts";
import { fmtDate } from "@/lib/format";
import { bookingStatus, stagesFor } from "@/lib/tracking";
import type { Booking } from "@/lib/types";

const FRUIT_ICONS: Record<string, string> = {
  Mango: "🥭", Grapes: "🍇", Pomegranate: "🍎", Banana: "🍌", Orange: "🍊",
  Lime: "🍋", Papaya: "🥭", Pineapple: "🍍", Guava: "🍐", Watermelon: "🍉",
};

export function DashboardShipments({ bookings }: { bookings: Booking[] }) {
  const delays = new Map(delayAlerts(bookings).map((alert) => [alert.booking.ref, alert.days]));
  return (
    <section aria-labelledby="shipments-heading" className="min-w-0 rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 id="shipments-heading" className="text-xl font-semibold">Shipments on the way</h2>
        <Link to="/bookings" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-medium text-primary">View all<ArrowRight className="size-4" aria-hidden /></Link>
      </div>
      {bookings.length ? <ul className="space-y-3">{bookings.map((booking) => {
        const stages = stagesFor(booking.sailing.direct);
        const stage = booking.tracking?.stage ?? 0;
        const days = delays.get(booking.ref);
        const progress = ((stage + 1) / stages.length) * 100;
        return (
          <li key={booking.ref}>
            <Link to="/bookings/$ref" params={{ ref: booking.ref }} aria-label={`Open shipment ${booking.ref}`} className={`block rounded-[20px] border p-4 transition-colors sm:p-[18px] ${days ? "border-destructive/25 bg-destructive/[0.02] hover:bg-destructive/5" : "border-border hover:bg-muted/30"}`}>
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                <div className="min-w-0">
                  <p className="font-mono text-sm font-semibold text-foreground">{booking.ref}</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">{portName(booking.sailing.pol)} → {portName(booking.sailing.pod)} · <span aria-hidden>{FRUIT_ICONS[booking.cargo.commodity] ?? "📦"}</span> {booking.cargo.commodity}</p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {days ? <span className="rounded-full border border-destructive/20 bg-destructive/10 px-3 py-1 text-xs font-semibold text-destructive">Delayed +{days}d</span> : null}
                  <StatusBadge status={bookingStatus(booking)} className="font-medium" />
                </div>
              </div>
              <div role="progressbar" aria-label={`Shipment progress ${booking.ref}`} aria-valuemin={0} aria-valuemax={stages.length} aria-valuenow={stage + 1} aria-valuetext={stages[stage]} className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-shipment-progress transition-[width] duration-500" style={{ width: `${progress}%` }} />
              </div>
              <div className="mt-2 flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs leading-relaxed">
                <p className="text-muted-foreground">Last: <span className="font-semibold text-foreground">{stages[stage]}</span> · Next: {stages[stage + 1] ?? "Delivery complete"}</p>
                <p className={days ? "font-semibold text-destructive" : "text-muted-foreground"}>ETA {fmtDate(booking.tracking?.latestEta ?? booking.sailing.eta)}{days ? ` (was ${fmtDate(booking.sailing.eta)})` : ""}</p>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{booking.sailing.carrier} · {booking.sailing.vessel} · {booking.quantity} {booking.quantity === 1 ? "container" : "containers"}</p>
            </Link>
          </li>
        );
      })}</ul> : <p className="py-4 text-sm text-muted-foreground">Your confirmed shipments will appear here.</p>}
    </section>
  );
}