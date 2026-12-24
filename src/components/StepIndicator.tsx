import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const BOOKING_STEPS = [
  { to: "/book/price", label: "Price" },
  { to: "/book/cargo", label: "Cargo" },
  { to: "/book/receiver", label: "Receiver" },
  { to: "/book/documents", label: "Documents" },
  { to: "/book/review", label: "Review" },
] as const;

export function StepIndicator({ pathname }: { pathname: string }) {
  const current = Math.max(
    0,
    BOOKING_STEPS.findIndex((step) => pathname.startsWith(step.to)),
  );
  const currentStep = BOOKING_STEPS[current];
  return (
    <nav aria-label="Booking steps" className="mb-8 rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5">
      <p className="mb-2 text-sm font-semibold text-muted-foreground sm:hidden">
        Step {current + 1} of {BOOKING_STEPS.length}: <span className="text-foreground">{currentStep?.label}</span>
      </p>
      <ol className="grid grid-cols-5 gap-1.5 sm:gap-2">
        {BOOKING_STEPS.map((step, index) => {
          const done = index < current;
          const active = index === current;
          const content = (
            <>
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                  done && "bg-primary text-primary-foreground",
                  active && "bg-action text-action-foreground",
                  !done && !active && "bg-muted text-muted-foreground",
                )}
              >
                {done ? <Check className="size-4" aria-hidden /> : index + 1}
              </span>
              <span className={cn("hidden truncate text-sm font-semibold sm:block", active ? "text-foreground" : "text-muted-foreground")}>
                {step.label}
              </span>
            </>
          );
          return (
            <li key={step.to} aria-current={active ? "step" : undefined} className="min-w-0">
              <div className={cn("mb-3 h-1 rounded-full", done || active ? "bg-primary" : "bg-muted")} />
              {done ? (
                <Link to={step.to} aria-label={`Go back to ${step.label}`} className="flex items-center gap-2 rounded-md">
                  {content}
                </Link>
              ) : (
                <div className="flex items-center gap-2">{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
