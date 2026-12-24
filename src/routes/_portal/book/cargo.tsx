import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ErrorSummary, StepActions } from "@/components/StepActions";
import { Field, PageHeading, SelectField, TextField } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { COMMODITIES, PACKAGING_TYPES, VENTILATION_OPTIONS, defaultTemperature } from "@/data/commodities";
import { pageHead } from "@/lib/format";
import { draftStore, updateDraft, useStore } from "@/lib/store";
import type { CargoForm } from "@/lib/types";
import { hasErrors, validateCargo } from "@/lib/validation";

export const Route = createFileRoute("/_portal/book/cargo")({
  head: () => pageHead("Cargo details", "Commodity, packaging, weights and reefer settings for your booking."),
  component: CargoPage,
});

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const commodityOptions = COMMODITIES.map((c) => ({ value: c.name, label: c.name }));

function CargoPage() {
  const draft = useStore(draftStore);
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  if (!draft) return null;
  const cargo = draft.cargo;
  const errors = submitted ? validateCargo(cargo) : {};
  const set = (patch: Partial<CargoForm>) => updateDraft({ cargo: { ...cargo, ...patch } });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors(validateCargo(cargo))) return;
    void navigate({ to: "/book/receiver" });
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <PageHeading title="Cargo details" description="Tell us what you are shipping and how the reefer should be set." />
      <div className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField
            id="commodity"
            label="Commodity"
            value={cargo.commodity}
            onChange={(commodity) => set({ commodity, temperature: defaultTemperature(commodity) })}
            options={commodityOptions}
            placeholder="Choose a commodity"
            error={errors.commodity}
          />
          <SelectField id="packaging" label="Packaging type" value={cargo.packaging} onChange={(packaging) => set({ packaging })} options={toOptions(PACKAGING_TYPES)} placeholder="Choose packaging" error={errors.packaging} />
          <TextField id="packages" label="Number of packages" inputMode="numeric" value={cargo.packages} onChange={(packages) => set({ packages })} error={errors.packages} />
          <TextField id="netWeight" label="Net weight (kg)" inputMode="decimal" value={cargo.netWeight} onChange={(netWeight) => set({ netWeight })} error={errors.netWeight} />
          <TextField id="grossWeight" label="Gross weight (kg)" inputMode="decimal" value={cargo.grossWeight} onChange={(grossWeight) => set({ grossWeight })} error={errors.grossWeight} />
          <TextField
            id="temperature"
            label="Temperature (°C)"
            inputMode="decimal"
            value={cargo.temperature}
            onChange={(temperature) => set({ temperature })}
            error={errors.temperature}
            hint="Filled in from the commodity. You can change it."
          />
          <SelectField id="ventilation" label="Ventilation" value={cargo.ventilation} onChange={(ventilation) => set({ ventilation })} options={toOptions(VENTILATION_OPTIONS)} placeholder="Choose ventilation" error={errors.ventilation} />
          <Field label="Remarks (optional)" htmlFor="remarks" className="sm:col-span-2">
            <Textarea id="remarks" rows={3} value={cargo.remarks} onChange={(event) => set({ remarks: event.target.value })} className="rounded-lg bg-background text-base md:text-base" />
          </Field>
        </div>
        <ErrorSummary show={hasErrors(errors)} />
      </div>
      <StepActions backTo="/book/price">
        <Button type="submit" variant="action" size="tap">
          Continue to receiver
        </Button>
      </StepActions>
    </form>
  );
}
