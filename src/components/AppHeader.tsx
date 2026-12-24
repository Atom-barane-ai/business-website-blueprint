import { Link, useNavigate } from "@tanstack/react-router";
import { ClipboardList, LayoutDashboard, LogOut, Snowflake, UserRound } from "lucide-react";
import { authStore, bookingsStore, useStore } from "@/lib/store";
import { bookingStatus } from "@/lib/tracking";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/bookings", label: "My Bookings", icon: ClipboardList },
  { to: "/profile", label: "Profile", icon: UserRound },
] as const;

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={inverse ? "flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-ink/10 text-brand-ink" : "flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"}>
        <Snowflake className="size-6" aria-hidden />
      </span>
      <span className={inverse ? "font-heading text-2xl font-semibold tracking-tight text-brand-ink" : "font-heading text-2xl font-semibold tracking-tight text-foreground"}>FreshReefer<span className="text-action">.</span></span>
    </span>
  );
}

export function AppHeader() {
  const user = useStore(authStore);
  const bookings = useStore(bookingsStore);
  const navigate = useNavigate();
  const open = bookings.filter((b) => bookingStatus(b) !== "Delivered").length;
  return (
    <header className="sticky top-0 z-40 bg-brand-deep text-brand-ink shadow-card">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6 lg:flex lg:justify-between lg:px-8">
        <Link to="/dashboard" aria-label="FreshReefer home"><Logo inverse /></Link>
        <nav aria-label="Main" className="order-3 col-span-2 grid grid-cols-3 gap-1 border-t border-brand-ink/10 pt-3 lg:order-none lg:flex lg:border-0 lg:pt-0">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className="flex min-h-12 items-center justify-center gap-2 rounded-lg px-2 text-xs font-semibold text-brand-ink/75 transition-colors hover:bg-brand-ink/10 hover:text-brand-ink sm:px-4 sm:text-sm" activeProps={{ className: "bg-brand-ink/10 text-brand-ink ring-1 ring-inset ring-brand-ink/15" }}>
              <Icon className="size-4 shrink-0" aria-hidden /><span>{label}</span>
              {to === "/bookings" && open > 0 ? <span className="hidden rounded-md bg-action px-1.5 py-0.5 text-[10px] text-action-foreground sm:inline">{open}</span> : null}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden max-w-40 truncate text-xs text-brand-ink/75 xl:block">{user?.email}</span>
          <button type="button" aria-label="Log out" className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-brand-ink/20 transition-colors hover:bg-brand-ink/10" onClick={() => { authStore.set(null); void navigate({ to: "/login" }); }}><LogOut className="size-4" aria-hidden /></button>
        </div>
      </div>
    </header>
  );
}
