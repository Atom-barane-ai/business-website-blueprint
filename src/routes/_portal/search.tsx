import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { format, parseISO, startOfDay } from "date-fns";
import { ArrowRight, CalendarIcon, CheckCircle2, Search, Ship, Snowflake } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Field, PageHeading, SelectField, controlClass } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MOVEMENT_TYPES, POD, POL } from "@/data/ports";
import { pageHead, toISO } from "@/lib/format";
import { searchStore, useStore } from "@/lib/store";
import type { MovementType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { hasErrors, validateSearchForm } from "@/lib/validation";

export const Route = createFileRoute("/_portal/search")({
  head: () => pageHead("Search schedules", "Find reefer sailings from Indian ports by route, movement type and cargo-ready date."),
  component: SearchPage,
});

const polOptions = POL.map((p) => ({ value: p.code, label: `${p.name} (${p.code})` }));
const podOptions = POD.map((p) => ({ value: p.code, label: `${p.name} (${p.code})` }));

function SearchPage() {
  const form = useStore(searchStore);
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const errors = submitted ? validateSearchForm(form) : {};
  const readyDate = form.readyDate ? parseISO(form.readyDate) : undefined;

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors(validateSearchForm(form)) || !form.movement) return;
    void navigate({ to: "/schedules", search: { pol: form.pol, pod: form.pod, movement: form.movement, date: form.readyDate } });
  }

  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">New booking · Find your sailing</p>
      <PageHeading title="Book a reefer container" description="Tell us where your fruit is going and when it will be ready." />
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-8">
        <div className="mb-6 flex items-center gap-3 border-b border-border pb-5"><span className="rounded-xl bg-secondary p-3 text-primary"><Ship className="size-5" aria-hidden /></span><div><h2 className="text-xl font-semibold">Shipment route</h2><p className="mt-1 text-xs text-muted-foreground">Choose your ports and cargo-ready date.</p></div></div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <SelectField id="pol" label="Port of loading (POL)" value={form.pol} onChange={(pol) => searchStore.set({ ...form, pol })} options={polOptions} placeholder="Choose a port" error={errors.pol} />
          <SelectField id="pod" label="Port of discharge (POD)" value={form.pod} onChange={(pod) => searchStore.set({ ...form, pod })} options={podOptions} placeholder="Choose a port" error={errors.pod} />
          <SelectField
            id="movement"
            label="Movement type"
            value={form.movement}
            onChange={(movement) => searchStore.set({ ...form, movement: movement as MovementType })}
            options={MOVEMENT_TYPES}
            placeholder="Choose a movement type"
            error={errors.movement}
          />
          <Field label="Cargo-ready date" htmlFor="readyDate" error={errors.readyDate}>
            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
              <PopoverTrigger asChild>
                <Button
                  id="readyDate"
                  type="button"
                  variant="outline"
                  className={cn(controlClass, "w-full justify-start px-3 font-normal", !readyDate && "text-muted-foreground", errors.readyDate && "border-destructive")}
                >
                  <CalendarIcon aria-hidden />
                  {readyDate ? format(readyDate, "d MMM yyyy") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={readyDate}
                  defaultMonth={readyDate ?? new Date()}
                  disabled={{ before: startOfDay(new Date()) }}
                  onSelect={(date) => {
                    searchStore.set({ ...form, readyDate: date ? toISO(date) : "" });
                    setCalendarOpen(false);
                  }}
                  className={cn("pointer-events-auto p-3")}
                />
              </PopoverContent>
            </Popover>
          </Field>
        </div>
        <Button type="submit" variant="action" size="tap" className="mt-8 w-full sm:w-auto">
          <Search aria-hidden />
          Search schedules<ArrowRight aria-hidden />
        </Button>
      </form>
      <aside className="space-y-5">
        <section className="rounded-2xl border border-border bg-card p-6 shadow-card"><p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">A simpler export journey</p><h2 className="mt-3 text-xl font-semibold">Fresh cargo. Clear choices.</h2><ul className="mt-5 space-y-5">{["Compare sailings and indicative rates", "Set the right reefer temperature", "Track each milestone after confirmation"].map((text) => <li key={text} className="flex gap-3 text-sm leading-relaxed"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />{text}</li>)}</ul></section>
        <section className="rounded-2xl bg-secondary p-6"><Snowflake className="size-6 text-primary" aria-hidden /><h2 className="mt-3 text-lg font-semibold text-primary">Good to know</h2><p className="mt-2 text-sm leading-relaxed text-secondary-foreground">Your cargo must be ready before the port cut-off. We show sailings that match your selected date.</p><p className="mt-4 border-t border-primary/10 pt-4 text-xs leading-relaxed text-muted-foreground">This is a demo. Schedules and rates are illustrative, not live carrier offers.</p></section>
      </aside>
      </div>
    </div>
  );
}
