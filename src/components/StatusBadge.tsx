import type { BookingStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STYLES: Record<BookingStatus, string> = {
  Requested: "bg-warning text-warning-foreground",
  Confirmed: "bg-success text-success-foreground",
  "In transit": "bg-info text-info-foreground",
  Delivered: "bg-muted text-foreground",
};

export function StatusBadge({ status, className }: { status: BookingStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ring-current/10", STYLES[status], className)}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {status}
    </span>
  );
}
