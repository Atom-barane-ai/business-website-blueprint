import { useState } from "react";
import { ChartColumn } from "lucide-react";
import { HISTORY_DESTINATIONS, HISTORY_MONTHS, historySummary, historyValue, type HistoryMetric } from "@/lib/booking-history";

const usd = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;

export function DashboardBookingChart() {
  const [metric, setMetric] = useState<HistoryMetric>("containers");
  const summary = historySummary();
  const totalContainers = summary.reduce((sum, row) => sum + row.totalContainers, 0);
  const totalFreight = summary.reduce((sum, row) => sum + row.freight, 0);
  const ceiling = metric === "containers" ? 20 : 80000;
  const legend = ["Jebel Ali", "London Gateway", "Rotterdam", "Dammam", "Singapore"];
  return (
    <section aria-labelledby="booking-chart-heading" className="min-w-0 rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        <div><h2 id="booking-chart-heading" className="flex items-center gap-2 text-lg font-semibold"><ChartColumn className="size-5 text-shipment-progress" aria-hidden />Bookings by month</h2><p className="mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">Last 6 months, split by destination. Earlier months include sample shipment history.</p></div>
        <div role="group" aria-label="Chart metric" className="flex self-start rounded-2xl bg-muted p-1">
          {(["containers", "freight"] as const).map((value) => <button key={value} type="button" aria-pressed={metric === value} onClick={() => setMetric(value)} className={`min-h-11 cursor-pointer whitespace-nowrap rounded-xl px-4 text-sm font-medium transition-colors ${metric === value ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>{value === "containers" ? "Containers" : "Freight (USD)"}</button>)}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-canvas p-3"><p className="text-xs text-muted-foreground">Containers · 6 months</p><p className="mt-1 font-heading text-2xl font-semibold">{totalContainers}</p></div>
        <div className="rounded-2xl bg-canvas p-3"><p className="text-xs text-muted-foreground">Freight spent · 6 months</p><p className="mt-1 font-heading text-2xl font-semibold">{usd(totalFreight)}</p></div>
      </div>
      <svg role="img" aria-label={`Monthly ${metric === "containers" ? "containers" : "freight in USD"} by destination, July to December. Sample history.`} viewBox="0 0 700 240" className="mt-4 w-full overflow-visible">
        {[0, 1, 2, 3, 4].map((tick) => {
          const y = 210 - tick * 48;
          return <g key={tick}><line x1="40" x2="696" y1={y} y2={y} stroke="var(--border)" /><text x="32" y={y + 4} textAnchor="end" fontSize="11" fill="var(--muted-foreground)">{metric === "containers" ? tick * 5 : `$${tick * 20}k`}</text></g>;
        })}
        {HISTORY_MONTHS.map((month, index) => {
          let heightSoFar = 0;
          return <g key={month}>{HISTORY_DESTINATIONS.map((destination, segment) => {
            const value = historyValue(destination, index, metric);
            const height = value / ceiling * 192;
            heightSoFar += height;
            const x = 51 + index * 109;
            const y = 210 - heightSoFar;
            return <path key={destination.name} d={segment === 4 && height > 0 ? `M${x},${y + 5} Q${x},${y} ${x + 5},${y} H${x + 83} Q${x + 88},${y} ${x + 88},${y + 5} V${y + height} H${x} Z` : `M${x},${y} h88 v${height} h-88 Z`} fill={destination.color}><title>{month} · {destination.name}: {metric === "containers" ? `${value} containers` : usd(value)}</title></path>;
          })}<text x={95 + index * 109} y="226" textAnchor="middle" fontSize="11" fill="var(--muted-foreground)">{month}</text></g>;
        })}
      </svg>
      <ul aria-label="Chart destinations" className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-2">{legend.map((name) => {
        const destination = HISTORY_DESTINATIONS.find((row) => row.name === name);
        return <li key={name} className="flex items-center gap-1 text-[11px] text-muted-foreground"><span aria-hidden className="size-3 rounded-full" style={{ backgroundColor: destination?.color }} />{name}</li>;
      })}</ul>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm"><caption className="sr-only">Sample shipment history by destination over six months</caption><thead className="text-[10px] uppercase text-muted-foreground"><tr><th scope="col" className="pb-2 font-medium">Destination</th><th scope="col" className="pb-2 pl-3 text-right font-medium">Containers</th><th scope="col" className="pb-2 pl-3 text-right font-medium">Freight</th><th scope="col" className="whitespace-nowrap pb-2 pl-3 text-right font-medium">Avg / box</th></tr></thead><tbody>{summary.map((row) => <tr key={row.name} className="border-t border-border/60"><th scope="row" className="py-3 font-medium"><span className="flex items-center gap-2"><span aria-hidden className="size-2 shrink-0 rounded-full" style={{ backgroundColor: row.color }} />{row.name}</span></th><td className="py-3 pl-3 text-right text-muted-foreground">{row.totalContainers}</td><td className="py-3 pl-3 text-right text-muted-foreground">{usd(row.freight)}</td><td className="py-3 pl-3 text-right text-muted-foreground">{usd(row.average)}</td></tr>)}</tbody></table>
      </div>
    </section>
  );
}