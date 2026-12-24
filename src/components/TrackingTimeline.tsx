import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function TrackingTimeline({ stages, current }: { stages: string[]; current: number }) {
  return (
    <ol className="space-y-0">
      {stages.map((stage, index) => {
        const done = index < current;
        const active = index === current;
        const last = index === stages.length - 1;
        return (
          <li
            key={stage}
            data-state={done ? "done" : active ? "current" : "upcoming"}
            aria-current={active ? "step" : undefined}
            className="grid grid-cols-[auto_minmax(0,1fr)] gap-4"
          >
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold",
                  done && "border-primary bg-primary text-primary-foreground",
                  active && "border-action bg-action text-action-foreground",
                  !done && !active && "border-border bg-background text-muted-foreground",
                )}
              >
                {done ? <Check className="size-4" aria-hidden /> : index + 1}
              </span>
              {last ? null : <span className={cn("w-0.5 flex-1", done ? "bg-primary" : "bg-border")} />}
            </div>
            <div className={cn("pb-6", last && "pb-0")}>
              <p className={cn("pt-1 text-base font-semibold", done || active ? "text-foreground" : "text-muted-foreground")}>{stage}</p>
              <p className="text-sm text-muted-foreground">{done ? "Completed" : active ? "Current stage" : "Upcoming"}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
