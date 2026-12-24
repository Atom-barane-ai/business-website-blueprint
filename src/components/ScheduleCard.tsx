import { ArrowRight, Ship } from "lucide-react";
import { Button } from "@/components/ui/button";
import { portName } from "@/data/ports";
import { fmtDate, fmtMoney } from "@/lib/format";
import type { Sailing } from "@/lib/types";

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-sm font-semibold text-foreground">{value}</dd>
    </div>
  );
}

export function SailingRoute({ sailing }: { sailing: Sailing }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">ETD</p>
        <p className="text-lg font-extrabold text-foreground">{fmtDate(sailing.etd)}</p>
        <p className="truncate text-sm text-muted-foreground">{portName(sailing.pol)}</p>
      </div>
      <div className="flex flex-col items-center text-muted-foreground">
        <ArrowRight className="size-5" aria-hidden />
        <span className="whitespace-nowrap text-xs font-semibold">{sailing.transitDays} days</span>
      </div>
      <div className="min-w-0 text-right">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">ETA</p>
        <p className="text-lg font-extrabold text-foreground">{fmtDate(sailing.eta)}</p>
        <p className="truncate text-sm text-muted-foreground">{portName(sailing.pod)}</p>
      </div>
    </div>
  );
}

export function ScheduleCard({ sailing, onSelect }: { sailing: Sailing; onSelect: () => void }) {
  return (
    <article data-testid="schedule-card" className="interactive-card rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
            <Ship className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-base font-bold text-foreground">{sailing.carrier}</h2>
            <p className="truncate text-sm text-muted-foreground">{sailing.service}</p>
          </div>
        </div>
        <span
          className={
            sailing.direct
              ? "rounded-full bg-success px-3 py-1 text-xs font-bold text-success-foreground"
              : "rounded-full bg-info px-3 py-1 text-xs font-bold text-info-foreground"
          }
        >
          {sailing.direct ? "Direct" : "Transshipment"}
        </span>
      </div>

      <div className="mt-4 rounded-xl bg-muted p-4">
        <SailingRoute sailing={sailing} />
        {sailing.transshipmentPort ? (
          <p className="mt-2 text-center text-xs font-medium text-muted-foreground">via {sailing.transshipmentPort}</p>
        ) : null}
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
        <Fact label="Vessel" value={sailing.vessel} />
        <Fact label="Voyage" value={sailing.voyage} />
        <Fact label="Port cut-off" value={fmtDate(sailing.portCutoff)} />
        <Fact label="Booking cut-off" value={fmtDate(sailing.bookingCutoff)} />
      </dl>

      <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          From <span className="text-lg font-extrabold text-foreground">{fmtMoney(sailing.freight20)}</span> per 20' reefer
        </p>
        <Button variant="action" size="tap" onClick={onSelect} className="w-full sm:w-auto">
          Select sailing
        </Button>
      </div>
    </article>
  );
}
