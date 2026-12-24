import { Link } from "@tanstack/react-router";
import { ClipboardList, Search, Snowflake, UserRound } from "lucide-react";

const NAV = [
  { to: "/search", label: "Search", icon: Search },
  { to: "/bookings", label: "My Bookings", icon: ClipboardList },
  { to: "/profile", label: "Profile", icon: UserRound },
] as const;

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Snowflake className="size-5" aria-hidden />
      </span>
      <span className="text-lg font-extrabold tracking-tight text-foreground">FreshReefer</span>
    </span>
  );
}

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/search" aria-label="FreshReefer home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="grid grid-cols-3 gap-1 sm:flex sm:gap-2">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              activeProps={{ className: "bg-secondary text-primary" }}
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              <span className="truncate">{label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
