import { createFileRoute, useHydrated, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Logo } from "@/components/AppHeader";
import { TextField } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/format";
import { authStore, useStore } from "@/lib/store";
import { hasErrors, validateLogin } from "@/lib/validation";

export const Route = createFileRoute("/login")({
  head: () => pageHead("Sign in", "Sign in to book reefer containers and track your fruit shipments."),
  component: LoginPage,
});

function LoginPage() {
  const hydrated = useHydrated();
  const user = useStore(authStore);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const errors = submitted ? validateLogin(email, password) : {};

  useEffect(() => {
    if (hydrated && user) void navigate({ to: "/search", replace: true });
  }, [hydrated, user, navigate]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors(validateLogin(email, password))) return;
    authStore.set({ email: email.trim() });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
        <Logo />
        <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-foreground">Sign in</h1>
        <p className="mt-1.5 text-base text-muted-foreground">Book reefer containers for your fruit exports.</p>
        <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
          <TextField id="email" label="Email" type="email" inputMode="email" autoComplete="email" value={email} onChange={setEmail} error={errors.email} placeholder="you@company.com" />
          <TextField id="password" label="Password" type="password" autoComplete="current-password" value={password} onChange={setPassword} error={errors.password} />
          <Button type="submit" variant="action" size="tap" className="w-full" disabled={!hydrated}>
            Sign in
          </Button>
        </form>
        <p className="mt-4 rounded-lg bg-muted p-3 text-sm text-muted-foreground">Demo: any email and password will work.</p>
      </div>
    </div>
  );
}
