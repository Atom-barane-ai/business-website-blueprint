import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { format, parseISO, startOfDay } from "date-fns";
import { ArrowRight, Building2, CalendarIcon, Lightbulb, Search, Warehouse } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Field, SelectField, controlClass } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { POD, POL, portName } from "@/data/ports";
import { pageHead, toISO } from "@/lib/format";
import { searchStore, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { hasErrors, validateSearchForm } from "@/lib/validation";

export const Route = createFileRoute("/_portal/search")({
  head: () => pageHead("Find a reefer sailing", "Find reefer sailings from Indian ports by route, movement type and cargo-ready date."),
  component: SearchPage,
});

const polOptions = POL.map((p) => ({ value: p.code, label: p.name }));
const podOptions = POD.map((p) => ({ value: p.code, label: p.name }));
const lanes = [
  { pol: "INNSA", pod: "NLRTM", description: "Grapes to Europe" },
  { pol: "INMUN", pod: "AEJEA", description: "Mangoes to the Gulf" },
  { pol: "INMAA", pod: "SGSIN", description: "Bananas to South-East Asia" },
  { pol: "INCOK", pod: "GBLGP", description: "Pomegranates to the UK" },
];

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
      <div className="mb-7"><h1 className="text-3xl font-semibold text-foreground">Find a reefer sailing</h1><p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">Tell us where your fruit is going and when it will be ready. We'll show the sailings that can still take your cargo.</p></div>
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,2.05fr)_minmax(0,1fr)]">
        <form onSubmit={onSubmit} noValidate className="min-w-0 rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7 lg:min-h-[580px]">
          <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
            <div className="[&_label]:after:ml-1 [&_label]:after:text-action [&_label]:after:content-['*']"><SelectField id="pol" label="Port of loading (POL)" value={form.pol} onChange={(pol) => searchStore.set({ ...form, pol })} options={polOptions} placeholder="Choose a port" error={errors.pol} hint="Indian port where the container is loaded." /></div>
            <div className="[&_label]:after:ml-1 [&_label]:after:text-action [&_label]:after:content-['*']"><SelectField id="pod" label="Port of discharge (POD)" value={form.pod} onChange={(pod) => searchStore.set({ ...form, pod })} options={podOptions} placeholder="Choose a port" error={errors.pod} hint="Destination port where the receiver collects." /></div>
            <fieldset className="min-w-0 sm:col-span-2"><legend className="mb-2 text-sm font-semibold">Movement type <span className="text-action">*</span></legend><div className="grid gap-3 sm:grid-cols-2">
              {([
                { value: "p2p", label: "Port to port", description: "You deliver the cargo to the port. We handle the sea leg.", icon: Building2 },
                { value: "d2p", label: "Door to port", description: "We pick up the empty reefer from your pack house and bring it back to port.", icon: Warehouse },
              ] as const).map(({ value, label, description, icon: Icon }) => <label key={value} className={cn("relative flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-colors", form.movement === value ? "border-shipment-progress bg-secondary/60 ring-3 ring-shipment-progress/10" : "border-border bg-card hover:bg-muted/40")}>
                <input type="radio" name="movement" value={value} checked={form.movement === value} onChange={() => searchStore.set({ ...form, movement: value })} className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0" aria-label={label} aria-describedby={errors.movement ? "movement-error" : undefined} />
                <span className={cn("rounded-xl p-2.5 peer-focus-visible:ring-3 peer-focus-visible:ring-ring", form.movement === value ? "bg-shipment-progress text-primary-foreground" : "bg-canvas text-muted-foreground")}><Icon className="size-5" aria-hidden /></span><span className="min-w-0"><span className="block text-base font-semibold">{label}</span><span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{description}</span></span>
              </label>)}
            </div>{errors.movement ? <p id="movement-error" className="mt-2 text-sm text-destructive">{errors.movement}</p> : null}</fieldset>
            <div className="[&_label]:after:ml-1 [&_label]:after:text-action [&_label]:after:content-['*']"><Field label="Cargo-ready date" htmlFor="readyDate" error={errors.readyDate} hint="The day your fruit is packed and pre-cooled.">
              <Popover open={calendarOpen} onOpenChange={setCalendarOpen}><PopoverTrigger asChild><Button id="readyDate" aria-label="Cargo-ready date" type="button" variant="outline" className={cn(controlClass, "w-full justify-between rounded-2xl px-4 font-normal", !readyDate && "text-muted-foreground", errors.readyDate && "border-destructive")}>{readyDate ? format(readyDate, "dd-MM-yyyy") : "Pick a date"}<CalendarIcon aria-hidden /></Button></PopoverTrigger><PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={readyDate} defaultMonth={readyDate ?? new Date()} disabled={{ before: startOfDay(new Date()) }} onSelect={(date) => { searchStore.set({ ...form, readyDate: date ? toISO(date) : "" }); setCalendarOpen(false); }} className="pointer-events-auto p-3" /></PopoverContent></Popover>
            </Field></div>
            <Button type="submit" variant="action" size="tap" className="w-full rounded-2xl shadow-lg shadow-action/20 sm:mt-[26px]"><Search aria-hidden />Search schedules</Button>
          </div>
        </form>
        <aside className="min-w-0 space-y-4">
          <section aria-labelledby="popular-lanes-heading" className="rounded-3xl border border-border bg-card p-5 shadow-card"><h2 id="popular-lanes-heading" className="font-sans text-xs font-semibold uppercase tracking-wide text-muted-foreground">Popular lanes</h2><ul className="mt-3 space-y-2">{lanes.map(({ pol, pod, description }) => <li key={pol}><button type="button" onClick={() => searchStore.set({ ...form, pol, pod })} className="grid min-h-16 w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-[18px] border border-border px-4 py-3 text-left transition-colors hover:border-primary/30 hover:bg-secondary/40"><span className="min-w-0"><span className="block text-sm font-semibold">{portName(pol)} → {portName(pod)}</span><span className="mt-0.5 block text-xs text-muted-foreground">{description}</span></span><ArrowRight className="size-4 text-muted-foreground" aria-hidden /></button></li>)}</ul></section>
          <section className="rounded-3xl border border-shipment-progress/20 bg-secondary/60 p-5 text-secondary-foreground"><h2 className="flex items-center gap-2 font-sans text-sm font-semibold"><Lightbulb className="size-4" aria-hidden />Good to know</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed"><li>Only sailings whose port cut-off is on or after your cargo-ready date are shown.</li><li>Book at least 4 days before departure — that's the booking cut-off.</li><li>Schedules in this demo cover roughly the next 5 weeks.</li></ul></section>
        </aside>
      </div>
    </div>
  );
}
