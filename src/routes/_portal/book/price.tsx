import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { SailingRoute } from "@/components/ScheduleCard";
import { StepActions } from "@/components/StepActions";
import { PageHeading } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { movementLabel } from "@/data/ports";
import { CONTAINER_TYPES, containerLabel } from "@/data/rates";
import { fmtDate, fmtMoney, pageHead } from "@/lib/format";
import { computePrice } from "@/lib/pricing";
import { draftStore, updateDraft, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_portal/book/price")({
  head: () => pageHead("Price", "Indicative reefer freight and local charges for the selected sailing."),
  component: PricePage,
});

const MAX_CONTAINERS = 10;

function PricePage() {
  const draft = useStore(draftStore);
  const navigate = useNavigate();
  if (!draft) return null;
  const { sailing } = draft;
  const price = computePrice(draft);

  return (
    <div>
      <PageHeading title="Price" description="Choose your container and check the indicative rate." />

      <section className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5">
        <h2 className="text-lg font-bold text-foreground">Selected sailing</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {sailing.carrier}, {sailing.vessel} / {sailing.voyage}, {movementLabel(draft.movement)}
        </p>
        <div className="mt-3 rounded-xl bg-muted p-4">
          <SailingRoute sailing={sailing} />
        </div>
      </section>

      <section className="mt-4 rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5">
        <h2 className="text-lg font-bold text-foreground">Container</h2>
        <div role="radiogroup" aria-label="Container type" className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {CONTAINER_TYPES.map((type) => {
            const selected = draft.containerType === type.value;
            return (
              <button
                key={type.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => updateDraft({ containerType: type.value })}
                className={cn(
                  "min-h-16 cursor-pointer rounded-xl border-2 p-4 text-left transition-colors",
                  selected ? "border-primary bg-secondary" : "border-border bg-background hover:border-primary/50",
                )}
              >
                <span className="block text-base font-bold text-foreground">{type.label}</span>
                <span className="block text-sm text-muted-foreground">
                  {fmtMoney(type.value === "20RF" ? sailing.freight20 : sailing.freight40)} freight each
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <span id="quantity-label" className="text-sm font-semibold text-foreground">
            Quantity
          </span>
          <div className="flex items-center gap-3" role="group" aria-labelledby="quantity-label">
            <Button type="button" variant="outline" className="size-12 rounded-lg" aria-label="Fewer containers" disabled={draft.quantity <= 1} onClick={() => updateDraft({ quantity: draft.quantity - 1 })}>
              <Minus aria-hidden />
            </Button>
            <span data-testid="quantity" aria-live="polite" className="w-8 text-center text-xl font-extrabold text-foreground">
              {draft.quantity}
            </span>
            <Button type="button" variant="outline" className="size-12 rounded-lg" aria-label="More containers" disabled={draft.quantity >= MAX_CONTAINERS} onClick={() => updateDraft({ quantity: draft.quantity + 1 })}>
              <Plus aria-hidden />
            </Button>
          </div>
        </div>
      </section>

      <section className="mt-4 rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-foreground">Price breakdown</h2>
          <span className="rounded-full bg-warning px-3 py-1 text-xs font-bold uppercase tracking-wide text-warning-foreground">Indicative rate</span>
        </div>
        <dl className="mt-3 space-y-2 text-base">
          <Row label={`Freight (${draft.quantity} x ${containerLabel(draft.containerType)})`} value={fmtMoney(price.freight, price.currency)} strong />
          <Row label="Local charges" value={fmtMoney(price.local, price.currency)} strong />
          {price.localLines.map((line) => (
            <Row key={line.label} label={line.label} value={fmtMoney(line.amount, price.currency)} sub />
          ))}
          <div className="flex items-baseline justify-between gap-4 rounded-xl bg-brand-deep p-4 text-brand-ink">
            <dt className="text-lg font-extrabold text-brand-ink">Total</dt>
            <dd data-testid="price-total" className="font-heading text-3xl font-semibold text-brand-ink">
              {fmtMoney(price.total, price.currency)}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-muted-foreground">
          Currency: {price.currency}. Rate valid until {fmtDate(sailing.rateValidUntil)}. The final rate is confirmed with your booking.
        </p>
      </section>

      <StepActions backTo="/search" backLabel="Back to search">
        <Button variant="action" size="tap" onClick={() => void navigate({ to: "/book/cargo" })}>
          Book now
        </Button>
      </StepActions>
    </div>
  );
}

function Row({ label, value, strong, sub }: { label: string; value: string; strong?: boolean; sub?: boolean }) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4", sub && "pl-4 text-sm text-muted-foreground")}>
      <dt className={cn(strong && "font-semibold text-foreground")}>{label}</dt>
      <dd className={cn("whitespace-nowrap", strong && "font-bold text-foreground")}>{value}</dd>
    </div>
  );
}
