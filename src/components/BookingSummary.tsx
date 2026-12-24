import { Ship, Snowflake, ShieldCheck } from "lucide-react";
import { portName } from "@/data/ports";
import { containerLabel } from "@/data/rates";
import { fmtDate, fmtMoney } from "@/lib/format";
import { computePrice } from "@/lib/pricing";
import type { Draft } from "@/lib/types";

export function BookingSummary({ draft }: { draft: Draft }) {
  const price = computePrice(draft);
  return (
    <aside aria-label="Booking summary" className="sticky top-28 overflow-hidden rounded-2xl border border-border bg-card shadow-card">
      <div className="bg-brand-deep p-5 text-brand-ink"><p className="text-xs font-semibold uppercase tracking-widest text-brand-ink/65">Your booking so far</p><h2 className="mt-2 text-xl font-semibold">{portName(draft.sailing.pol)}<span className="mx-2 text-brand-ink/50">→</span>{portName(draft.sailing.pod)}</h2></div>
      <div className="space-y-5 p-5">
        <div className="flex gap-3"><Ship className="mt-1 size-5 shrink-0 text-primary" aria-hidden /><div className="min-w-0"><p className="text-sm font-semibold">{draft.sailing.carrier}</p><p className="mt-1 text-xs text-muted-foreground">{draft.sailing.vessel} · {draft.sailing.voyage}</p></div></div>
        <dl className="grid grid-cols-2 gap-4 text-sm"><div><dt className="text-xs text-muted-foreground">Departure</dt><dd className="mt-1 font-semibold">{fmtDate(draft.sailing.etd)}</dd></div><div><dt className="text-xs text-muted-foreground">Arrival</dt><dd className="mt-1 font-semibold">{fmtDate(draft.sailing.eta)}</dd></div></dl>
        <div className="rounded-xl bg-muted p-3 text-sm"><p className="font-semibold">{draft.quantity} × {containerLabel(draft.containerType)}</p>{draft.cargo.commodity ? <p className="mt-2 flex items-center gap-2 text-muted-foreground"><Snowflake className="size-4" aria-hidden />{draft.cargo.commodity} · {draft.cargo.temperature} °C</p> : null}</div>
        <div className="border-t border-border pt-4"><p className="text-xs text-muted-foreground">Indicative total</p><p className="mt-1 font-heading text-3xl font-semibold text-primary">{fmtMoney(price.total)}</p></div>
        <p className="flex gap-2 text-xs leading-relaxed text-muted-foreground"><ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden />Your details stay saved as you move between steps.</p>
      </div>
    </aside>
  );
}
