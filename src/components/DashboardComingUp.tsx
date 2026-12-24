import { Link } from "@tanstack/react-router";
import { format, parseISO } from "date-fns";
import { CalendarClock } from "lucide-react";
import { upcomingMilestones } from "@/lib/upcoming";
import type { Booking } from "@/lib/types";

export function DashboardComingUp({ bookings }: { bookings: Booking[] }) {
  const events = upcomingMilestones(bookings, new Date());
  return (
    <section aria-labelledby="coming-up-heading" className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6">
      <h2 id="coming-up-heading" className="flex items-center gap-2 text-xl font-semibold"><CalendarClock className="size-6 text-shipment-progress" aria-hidden />Coming up</h2>
      {events.length ? <ul className="mt-6 space-y-5">{events.map((event) => {
        const urgent = event.cutoff && event.days <= 2;
        return <li key={`${event.ref}-${event.label}`}>
          <Link to="/bookings/$ref" params={{ ref: event.ref }} aria-label={`${event.label} for ${event.ref}`} className="flex items-center gap-3 rounded-xl p-1 transition-colors hover:bg-muted/40">
            <div className={`flex size-14 shrink-0 flex-col items-center justify-center rounded-2xl ${urgent ? "bg-action/5 text-action" : "bg-canvas text-foreground"}`}>
              <span className="font-heading text-2xl font-semibold leading-none">{format(parseISO(event.date), "dd")}</span>
              <span className="mt-1 text-[10px] font-medium uppercase">{format(parseISO(event.date), "MMM")}</span>
            </div>
            <div className="min-w-0"><p className="text-sm font-semibold text-foreground">{event.label}</p><p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{event.ref} · {event.days === 0 ? "today" : `in ${event.days} ${event.days === 1 ? "day" : "days"}`}</p></div>
          </Link>
        </li>;
      })}</ul> : <p className="mt-6 text-sm text-muted-foreground">No upcoming milestones.</p>}
    </section>
  );
}