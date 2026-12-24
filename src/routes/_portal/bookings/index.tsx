import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { PageHeading } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { portName } from "@/data/ports";
import { fmtDate, pageHead } from "@/lib/format";
import { bookingsStore, useStore } from "@/lib/store";
import { BOOKING_STATUSES, bookingStatus } from "@/lib/tracking";
import type { BookingStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

interface BookingsSearch {
  status?: BookingStatus;
}

export const Route = createFileRoute("/_portal/bookings/")({
  validateSearch: (search: Record<string, unknown>): BookingsSearch => {
    const status = BOOKING_STATUSES.find((s) => s === search["status"]);
    return status ? { status } : {};
  },
  head: () => pageHead("My Bookings", "All your reefer bookings with route, commodity, departure and status."),
  component: BookingsPage,
});

function BookingsPage() {
  const { status } = Route.useSearch();
  const navigate = Route.useNavigate();
  const bookings = useStore(bookingsStore);
  const rows = bookings.map((booking) => ({ booking, status: bookingStatus(booking) })).filter((row) => !status || row.status === status);
  const filters: { label: string; value: BookingStatus | undefined }[] = [{ label: "All", value: undefined }, ...BOOKING_STATUSES.map((s) => ({ label: s, value: s }))];

  return (
    <div>
      <div className="mb-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-start"><PageHeading title="My Bookings" description="Open a booking to see its details and tracking." /><Button asChild variant="action" size="tap"><Link to="/search">New booking</Link></Button></div>

      <div role="group" aria-label="Filter by status" className="mb-5 flex flex-wrap gap-2">
        {filters.map((filter) => {
          const active = filter.value === status;
          return (
            <button
              key={filter.label}
              type="button"
              aria-pressed={active}
              onClick={() => void navigate({ to: ".", search: filter.value ? { status: filter.value } : {}, replace: true })}
              className={cn(
                "h-11 cursor-pointer rounded-full border px-4 text-sm font-bold transition-colors",
                active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:bg-accent",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-muted p-8 text-center">
          <h2 className="text-xl font-bold text-foreground">No bookings here</h2>
          <p className="mt-1.5 text-base text-muted-foreground">{status ? `You have no bookings with status ${status}.` : "You have not made a booking yet."}</p>
          <Button asChild variant="action" size="tap" className="mt-5">
            <Link to="/search">Book a reefer container</Link>
          </Button>
        </div>
      ) : (
        <>
          {/* Phones: cards */}
          <ul className="space-y-3 md:hidden">
            {rows.map(({ booking, status: rowStatus }) => (
              <li key={booking.ref}>
                <Link to="/bookings/$ref" params={{ ref: booking.ref }} className="block rounded-2xl border border-border bg-card p-4 shadow-card">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                    <p className="truncate font-mono text-sm font-semibold text-foreground">{booking.ref}</p>
                    <StatusBadge status={rowStatus} />
                  </div>
                  <p className="mt-2 text-base font-semibold text-foreground">
                    {portName(booking.sailing.pol)} to {portName(booking.sailing.pod)}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {booking.cargo.commodity}, ETD {fmtDate(booking.sailing.etd)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>

          {/* Larger screens: table */}
          <div className="hidden overflow-hidden rounded-2xl border border-border bg-card shadow-card md:block">
            <table className="w-full text-left text-base">
              <thead className="bg-muted text-xs font-bold uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="px-5 py-3">Reference</th>
                  <th scope="col" className="px-5 py-3">Route</th>
                  <th scope="col" className="px-5 py-3">Commodity</th>
                  <th scope="col" className="px-5 py-3">ETD</th>
                  <th scope="col" className="px-5 py-3">Status</th>
                  <th scope="col" className="px-5 py-3"><span className="sr-only">Open</span></th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ booking, status: rowStatus }) => (
                  <tr key={booking.ref} className="border-t border-border transition-colors hover:bg-muted/50">
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-primary">{booking.ref}</td>
                    <td className="px-5 py-4">
                      {portName(booking.sailing.pol)} to {portName(booking.sailing.pod)}
                    </td>
                    <td className="px-5 py-4">{booking.cargo.commodity}</td>
                    <td className="whitespace-nowrap px-5 py-4">{fmtDate(booking.sailing.etd)}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={rowStatus} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        to="/bookings/$ref"
                        params={{ ref: booking.ref }}
                        aria-label={`Open booking ${booking.ref}`}
                        className="inline-flex h-11 items-center gap-1 rounded-lg px-3 text-sm font-bold text-primary hover:bg-accent"
                      >
                        Open
                        <ChevronRight className="size-4" aria-hidden />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
