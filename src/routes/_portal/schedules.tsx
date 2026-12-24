import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { CalendarX } from "lucide-react";
import { ScheduleCard } from "@/components/ScheduleCard";
import { PageHeading } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { movementLabel, portName } from "@/data/ports";
import { searchSailings, sortSailings } from "@/data/schedules";
import { fmtDate, pageHead } from "@/lib/format";
import { EMPTY_CARGO, EMPTY_DOCUMENTS, EMPTY_RECEIVER, draftStore } from "@/lib/store";
import type { MovementType, Sailing, SortKey } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ScheduleSearch {
  pol?: string;
  pod?: string;
  movement?: MovementType;
  date?: string;
  sort?: SortKey;
}

const SORTS: { value: SortKey; label: string }[] = [
  { value: "earliest", label: "Earliest" },
  { value: "fastest", label: "Fastest" },
  { value: "cheapest", label: "Cheapest" },
];

export const Route = createFileRoute("/_portal/schedules")({
  validateSearch: (search: Record<string, unknown>): ScheduleSearch => {
    const out: ScheduleSearch = {};
    const pol = search["pol"];
    const pod = search["pod"];
    const movement = search["movement"];
    const date = search["date"];
    const sort = search["sort"];
    if (typeof pol === "string") out.pol = pol;
    if (typeof pod === "string") out.pod = pod;
    if (movement === "p2p" || movement === "d2p") out.movement = movement;
    if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) out.date = date;
    if (sort === "earliest" || sort === "fastest" || sort === "cheapest") out.sort = sort;
    return out;
  },
  head: () => pageHead("Schedules", "Compare reefer sailings by departure, transit time and price."),
  component: SchedulesPage,
});

function SchedulesPage() {
  const { pol, pod, movement, date, sort = "earliest" } = Route.useSearch();
  const navigate = useNavigate();
  const routeNavigate = Route.useNavigate();

  if (!pol || !pod || !movement || !date) {
    return (
      <EmptyState title="Start with a search" text="Choose your ports, movement type and cargo-ready date to see sailings." />
    );
  }

  // The portal layout renders this page in the browser only, so today's date is safe to read here.
  const sailings = sortSailings(searchSailings(pol, pod, date, new Date()), sort);

  function select(sailing: Sailing) {
    if (!movement || !date) return;
    const existing = draftStore.get();
    draftStore.set({
      containerType: "40HR",
      quantity: 1,
      cargo: EMPTY_CARGO,
      receiver: EMPTY_RECEIVER,
      documents: EMPTY_DOCUMENTS,
      termsAccepted: false,
      ...existing,
      movement,
      readyDate: date,
      sailing,
    });
    void navigate({ to: "/book/price" });
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeading title={`${portName(pol)} to ${portName(pod)}`} description={`${movementLabel(movement)}, cargo ready ${fmtDate(date)}`} />
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Sort sailings" className="grid grid-cols-3 gap-1 rounded-xl bg-muted p-1">
          {SORTS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={sort === option.value}
              onClick={() => void routeNavigate({ to: ".", search: (prev) => ({ ...prev, sort: option.value }), replace: true })}
              className={cn(
                "h-11 cursor-pointer rounded-lg px-4 text-sm font-bold transition-colors",
                sort === option.value ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <Button asChild variant="outline" size="tap">
          <Link to="/search">Change search</Link>
        </Button>
      </div>

      {sailings.length === 0 ? (
        <EmptyState title="No sailings found" text="No sailing on this route can take cargo ready on that date. Try an earlier cargo-ready date or another port." />
      ) : (
        <div className="space-y-4">
          <p className="text-sm font-medium text-muted-foreground">
            {sailings.length} {sailings.length === 1 ? "sailing" : "sailings"} found
          </p>
          {sailings.map((sailing) => (
            <ScheduleCard key={sailing.id} sailing={sailing} onSelect={() => select(sailing)} />
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-border bg-muted p-8 text-center">
      <CalendarX className="mx-auto size-10 text-muted-foreground" aria-hidden />
      <h2 className="mt-3 text-xl font-bold text-foreground">{title}</h2>
      <p className="mt-1.5 text-base text-muted-foreground">{text}</p>
      <Button asChild variant="action" size="tap" className="mt-5">
        <Link to="/search">Back to search</Link>
      </Button>
    </div>
  );
}
