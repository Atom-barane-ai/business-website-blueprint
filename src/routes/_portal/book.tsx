import { Outlet, createFileRoute, redirect, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { BookingSummary } from "@/components/BookingSummary";
import { StepIndicator } from "@/components/StepIndicator";
import { draftStore, useStore } from "@/lib/store";

export const Route = createFileRoute("/_portal/book")({
  beforeLoad: ({ location }) => {
    if (location.pathname === "/book" || location.pathname === "/book/") throw redirect({ to: "/book/price" });
  },
  component: BookLayout,
});

function BookLayout() {
  const draft = useStore(draftStore);
  const pathname = useLocation({ select: (location) => location.pathname });
  const navigate = useNavigate();

  // A booking starts from a selected sailing; without one, go back to the search.
  useEffect(() => {
    if (!draft) void navigate({ to: "/search", replace: true });
  }, [draft, navigate]);

  if (!draft) return <p className="py-16 text-center text-muted-foreground">Loading...</p>;

  return (
    <div className="mx-auto">
      <StepIndicator pathname={pathname} />
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0"><Outlet /></div>
        <div className="hidden lg:block"><BookingSummary draft={draft} /></div>
      </div>
    </div>
  );
}
