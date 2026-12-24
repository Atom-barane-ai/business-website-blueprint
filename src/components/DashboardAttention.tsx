import { Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, ChevronRight, FileWarning, Hourglass, X } from "lucide-react";
import { useState } from "react";
import { portName } from "@/data/ports";
import { attentionTasks, delayAlerts } from "@/lib/dashboard-alerts";
import { fmtDate } from "@/lib/format";
import type { Booking } from "@/lib/types";

export function DashboardDelayAlerts({ bookings }: { bookings: Booking[] }) {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const alerts = delayAlerts(bookings).filter((alert) => !dismissed.includes(alert.id));
  if (!alerts.length) return null;
  return (
    <section aria-label="Shipment delay alerts" className="space-y-3">
      {alerts.map(({ booking, days, id }) => (
        <div key={id} role="alert" className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-2 text-destructive sm:px-5">
          <Link to="/bookings/$ref/tracking" params={{ ref: booking.ref }} aria-label={`View delayed shipment ${booking.ref}`} className="flex min-h-11 min-w-0 flex-wrap items-center gap-x-2 gap-y-1 rounded-lg text-sm leading-relaxed">
            <AlertTriangle className="size-4 shrink-0" aria-hidden />
            <span className="font-semibold">Running late: <span className="font-mono">{booking.ref}</span></span>
            <span>· {portName(booking.sailing.pol)} → {portName(booking.sailing.pod)} · ETA {fmtDate(booking.sailing.eta)} → {fmtDate(booking.tracking?.latestEta ?? booking.sailing.eta)}</span>
            <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-bold">+{days}d</span><ChevronRight className="size-4" aria-hidden />
          </Link>
          <button type="button" aria-label={`Dismiss delay alert ${booking.ref}`} className="flex size-11 cursor-pointer items-center justify-center rounded-xl transition-colors hover:bg-destructive/10" onClick={() => setDismissed((prev) => [...prev, id])}><X className="size-4" aria-hidden /></button>
        </div>
      ))}
    </section>
  );
}

export function DashboardAttention({ bookings }: { bookings: Booking[] }) {
  const tasks = attentionTasks(bookings);
  return (
    <section aria-labelledby="attention-heading" className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7">
      <div className="mb-5 flex items-center gap-3"><AlertTriangle className="size-5 shrink-0 text-action" aria-hidden /><h2 id="attention-heading" className="flex-1 text-xl font-semibold">Needs your attention</h2><span aria-label={`${tasks.length} attention tasks`} className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">{tasks.length}</span></div>
      {tasks.length ? <ul className="space-y-3">{tasks.map(({ id, kind, booking, missing }) => {
        const documents = kind === "documents";
        const Icon = documents ? FileWarning : Hourglass;
        return <li key={id} className={documents ? "rounded-2xl border border-warning-foreground/20 bg-warning/20" : "rounded-2xl border border-info-foreground/20 bg-info/30"}>
          <Link to="/bookings/$ref" params={{ ref: booking.ref }} aria-label={`View ${documents ? "pending documents" : "carrier confirmation"} for ${booking.ref}`} className="grid min-h-20 grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl p-4 transition-colors hover:bg-muted/40 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
            <span className={documents ? "rounded-xl bg-warning p-3 text-warning-foreground" : "rounded-xl bg-info p-3 text-info-foreground"}><Icon className="size-5" aria-hidden /></span>
            <div className="min-w-0"><p className="text-sm font-semibold text-foreground">{documents ? `${missing.length} ${missing.length === 1 ? "document" : "documents"} pending` : "Waiting for carrier confirmation"} · <span className="font-mono">{booking.ref}</span></p><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{documents ? `${missing.join(", ")}. Port cut-off: ${fmtDate(booking.sailing.portCutoff)}.` : `${portName(booking.sailing.pol)} → ${portName(booking.sailing.pod)}, departs ${fmtDate(booking.sailing.etd)}. Open the booking to review its status.`}</p></div>
            <span className="col-start-2 flex items-center gap-1 text-sm font-semibold text-primary sm:col-start-auto">View<ChevronRight className="size-4" aria-hidden /></span>
          </Link>
        </li>;
      })}</ul> : <p className="flex items-center gap-2 rounded-xl bg-secondary p-4 text-sm text-secondary-foreground"><CheckCircle2 className="size-5" aria-hidden />All caught up. No pending tasks.</p>}
    </section>
  );
}
