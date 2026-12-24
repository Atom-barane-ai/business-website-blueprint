import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Box, CalendarDays, ChevronRight, ClipboardCheck, FileText, Plus, Ship } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { portName } from "@/data/ports";
import { bookingOverview } from "@/lib/overview";
import { fmtDate, pageHead } from "@/lib/format";
import { authStore, bookingsStore, draftStore, useStore } from "@/lib/store";
import { bookingStatus, pendingDocuments, stagesFor } from "@/lib/tracking";

export const Route = createFileRoute("/_portal/dashboard")({
  head: () => pageHead("Dashboard", "Your reefer shipments, upcoming departures and booking tasks in one place."),
  component: Dashboard,
});

function Dashboard() {
  const user = useStore(authStore);
  const bookings = useStore(bookingsStore);
  const draft = useStore(draftStore);
  const { active, requested, containers, pending: docs } = bookingOverview(bookings);
  const name = user?.email.split("@")[0]?.split(/[._-]/)[0] || "there";
  const upcoming = [...bookings].filter((b) => b.sailing.etd >= format(new Date(), "yyyy-MM-dd")).sort((a,b) => a.sailing.etd.localeCompare(b.sailing.etd)).slice(0, 3);
  const stats = [
    { label: "Active shipments", value: active.length, icon: Ship, note: "Confirmed and on the way" },
    { label: "Awaiting confirmation", value: requested.length, icon: ClipboardCheck, note: "Booking requests submitted" },
    { label: "Active containers", value: containers, icon: Box, note: "Across your active shipments" },
    { label: "Documents pending", value: docs, icon: FileText, note: "Files still to be provided" },
  ];
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-brand-deep p-6 text-brand-ink sm:p-9">
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-28 size-96 rounded-full border-[48px] border-brand-ink/5" />
        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink/60">Your export workspace · {format(new Date(), "d MMM yyyy")}</p><h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Welcome back, <span className="capitalize">{name}</span>.</h1><p className="mt-3 max-w-lg text-sm leading-relaxed text-brand-ink/75">From your first booking to final delivery. Keep every shipment moving, with everything in one place.</p></div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col"><Button asChild variant="action" size="tap"><Link to="/search"><Plus aria-hidden />New booking</Link></Button>{draft ? <Button asChild variant="ghost" size="tap" className="border border-brand-ink/20 text-brand-ink hover:bg-brand-ink/10 hover:text-brand-ink"><Link to="/book/price">Continue booking<ArrowRight aria-hidden /></Link></Button> : null}</div>
        </div>
      </section>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map(({label,value,icon:Icon,note}) => <section key={label} className="rounded-2xl border border-border bg-card p-5 shadow-card"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-muted-foreground">{label}</p><span className="rounded-xl bg-secondary p-2 text-primary"><Icon className="size-4" aria-hidden /></span></div><p className="mt-3 font-heading text-4xl font-semibold">{value}</p><p className="mt-2 text-[11px] text-muted-foreground">{note}</p></section>)}</div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <div className="flex items-center justify-between gap-3 border-b border-border p-5"><div><h2 className="text-xl font-semibold">Shipment overview</h2><p className="mt-1 text-xs text-muted-foreground">Your latest bookings at a glance</p></div><Link to="/bookings" className="flex min-h-11 items-center gap-1 text-xs font-semibold text-primary">View all<ChevronRight className="size-4" aria-hidden /></Link></div>
          {bookings.length ? <ul className="divide-y divide-border">{bookings.slice(0,4).map((b) => {
            const status = bookingStatus(b); const stages = stagesFor(b.sailing.direct); const progress = b.tracking ? ((b.tracking.stage + 1) / stages.length) * 100 : 0;
            return <li key={b.ref}><Link to="/bookings/$ref" params={{ref:b.ref}} className="block p-5 transition-colors hover:bg-muted/50"><div className="flex flex-wrap items-center justify-between gap-2"><span className="font-mono text-xs font-semibold text-primary">{b.ref}</span><StatusBadge status={status} /></div><p className="mt-3 flex flex-wrap items-center gap-2 text-base font-semibold">{portName(b.sailing.pol)}<ArrowRight className="size-4 text-muted-foreground" aria-hidden />{portName(b.sailing.pod)}</p><p className="mt-1 text-xs text-muted-foreground">{b.cargo.commodity} · {b.quantity} containers · {b.sailing.carrier}</p><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{width:`${progress}%`}} /></div><div className="mt-2 flex flex-wrap justify-between gap-2 text-[11px] text-muted-foreground"><span>{b.tracking ? stages[b.tracking.stage] : "Awaiting carrier confirmation"}</span><span>ETA {fmtDate(b.tracking?.latestEta ?? b.sailing.eta)}</span></div></Link></li>;
          })}</ul> : <p className="p-6 text-sm text-muted-foreground">Your shipments will appear here after your first booking.</p>}
        </section>
        <div className="space-y-6">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card"><h2 className="text-xl font-semibold">Needs your attention</h2><p className="mt-1 text-xs text-muted-foreground">A clear next step for every booking</p><div className="mt-4 space-y-3">{bookings.filter((b) => pendingDocuments(b).length > 0 || !b.tracking).slice(0,3).map((b) => <Link key={b.ref} to="/bookings/$ref" params={{ref:b.ref}} className="flex items-center gap-3 rounded-xl bg-warning/70 p-3 text-warning-foreground transition-colors hover:bg-warning"><FileText className="size-4 shrink-0" aria-hidden /><div className="min-w-0 flex-1"><p className="font-mono text-xs font-semibold">{b.ref}</p><p className="mt-1 text-xs">{pendingDocuments(b).length ? `${pendingDocuments(b).length} documents pending` : "Waiting for confirmation"}</p></div><ChevronRight className="size-4 shrink-0" aria-hidden /></Link>)}{!docs && !requested.length ? <p className="text-sm text-muted-foreground">All caught up. No pending tasks.</p> : null}</div></section>
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card"><h2 className="flex items-center gap-2 text-xl font-semibold"><CalendarDays className="size-5 text-primary" aria-hidden />Coming up</h2><div className="mt-4 space-y-4">{upcoming.map((b) => <div key={b.ref} className="flex gap-3"><div className="flex size-12 shrink-0 flex-col items-center justify-center rounded-xl bg-secondary text-primary"><span className="text-[10px] font-semibold uppercase">{format(new Date(b.sailing.etd),"MMM")}</span><span className="font-heading text-xl font-semibold">{format(new Date(b.sailing.etd),"d")}</span></div><div className="min-w-0"><p className="text-sm font-semibold">Departure to {portName(b.sailing.pod)}</p><p className="mt-1 truncate text-xs text-muted-foreground">{b.ref} · {b.sailing.vessel}</p></div></div>)}{!upcoming.length ? <p className="text-sm text-muted-foreground">No upcoming departures.</p> : null}</div></section>
        </div>
      </div>
    </div>
  );
}
