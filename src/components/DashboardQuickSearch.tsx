import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { portName } from "@/data/ports";
import { QUICK_SEARCHES, quickSearchParams } from "@/lib/quick-search";
import { searchStore } from "@/lib/store";

export function DashboardQuickSearch() {
  return (
    <section aria-labelledby="quick-search-heading" className="rounded-3xl border border-border bg-card p-5 shadow-card">
      <h2 id="quick-search-heading" className="text-lg font-semibold">Quick search</h2>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">See sailings for cargo ready in 2 days.</p>
      <ul className="mt-3 space-y-2">
        {QUICK_SEARCHES.map(({ pol, pod, description }) => {
          const search = quickSearchParams(pol, pod, new Date());
          return <li key={`${pol}-${pod}`}>
            <Link to="/schedules" search={search} onClick={() => searchStore.set({ pol, pod, movement: search.movement, readyDate: search.date })} className="grid min-h-[58px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-[18px] border border-border px-4 py-3 transition-colors hover:border-primary/30 hover:bg-secondary/40">
              <div className="min-w-0"><p className="text-sm font-medium text-foreground">{portName(pol)} → {portName(pod)}</p><p className="mt-0.5 text-xs text-muted-foreground">{description}</p></div>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            </Link>
          </li>;
        })}
      </ul>
    </section>
  );
}