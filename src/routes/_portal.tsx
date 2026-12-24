import { Outlet, createFileRoute, useHydrated, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { AppHeader } from "@/components/AppHeader";
import { authStore, useStore } from "@/lib/store";

export const Route = createFileRoute("/_portal")({
  component: PortalLayout,
});

function PortalLayout() {
  const hydrated = useHydrated();
  const user = useStore(authStore);
  const navigate = useNavigate();

  // The demo login lives in the browser only, so the check runs after the page loads.
  useEffect(() => {
    if (hydrated && !user) void navigate({ to: "/login", replace: true });
  }, [hydrated, user, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
        {hydrated && user ? <Outlet /> : <p className="py-16 text-center text-muted-foreground">Loading...</p>}
      </main>
    </div>
  );
}
