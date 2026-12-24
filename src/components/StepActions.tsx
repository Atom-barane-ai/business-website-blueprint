import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

type BackTarget = "/search" | "/book/price" | "/book/cargo" | "/book/receiver" | "/book/documents";

export function StepActions({ backTo, backLabel = "Back", children }: { backTo: BackTarget; backLabel?: string; children: ReactNode }) {
  return (
    <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Button asChild variant="outline" size="tap">
        <Link to={backTo}>
          <ArrowLeft aria-hidden />
          {backLabel}
        </Link>
      </Button>
      {children}
    </div>
  );
}

export function ErrorSummary({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <p role="alert" className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm font-semibold text-destructive">
      Please fix the highlighted fields to continue.
    </p>
  );
}
