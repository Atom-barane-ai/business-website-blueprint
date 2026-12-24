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
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-sm font-bold", STYLES[status], className)}>
      {status}
    </span>
  );
}
