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
    <div className="flex min-h-screen flex-col bg-canvas">
      <AppHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {hydrated && user ? <div className="page-enter"><Outlet /></div> : <p className="py-16 text-center text-muted-foreground">Loading...</p>}
      </main>
      <footer className="mx-auto w-full max-w-7xl px-4 pb-6 pt-8 text-xs text-muted-foreground sm:px-6 lg:px-8"><div className="flex flex-wrap justify-between gap-2 border-t border-border pt-5"><span>FreshReefer · Fresh cargo. Clear journeys.</span><span>Demo portal · All shipment data is simulated.</span></div></footer>
    </div>
  );
}
