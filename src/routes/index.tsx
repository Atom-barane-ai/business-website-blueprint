import { createFileRoute, useHydrated, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Logo } from "@/components/AppHeader";
import { pageHead } from "@/lib/format";
import { authStore, useStore } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => pageHead("Reefer container booking", "Book reefer containers for fruit exports from India and track every shipment."),
  component: Index,
});

function Index() {
  const hydrated = useHydrated();
  const user = useStore(authStore);
  const navigate = useNavigate();

  useEffect(() => {
    if (hydrated) void navigate({ to: user ? "/dashboard" : "/login", replace: true });
  }, [hydrated, user, navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background px-4">
      <Logo />
      <p className="text-sm text-muted-foreground">Opening the booking portal...</p>
    </div>
  );
}
