import { createFileRoute, useHydrated, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, ShieldCheck, Ship, Snowflake } from "lucide-react";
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
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const errors = submitted ? validateLogin(email, password) : {};

  useEffect(() => {
    if (hydrated && user) void navigate({ to: "/dashboard", replace: true });
  }, [hydrated, user, navigate]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors(validateLogin(email, password))) return;
    authStore.set({ email: email.trim() });
  }

  return (
    <div className="grid min-h-screen bg-card lg:grid-cols-2">
      <section className="relative hidden flex-col justify-between overflow-hidden bg-brand-deep p-12 text-brand-ink lg:flex xl:p-16">
        <Logo inverse />
        <div aria-hidden className="pointer-events-none absolute -right-48 top-36 size-[650px] rounded-full border-[80px] border-brand-ink/5" />
        <div className="relative py-16"><span className="inline-flex items-center gap-2 rounded-full border border-brand-ink/20 px-3 py-2 text-xs text-brand-ink/80"><Snowflake className="size-4" aria-hidden />Built for fresh exports</span><h2 className="mt-8 max-w-lg text-5xl font-semibold leading-[1.12] xl:text-6xl">Fresh from origin.<br /><span className="text-brand-ink/55">Confident to destination.</span></h2><p className="mt-6 max-w-md text-base leading-relaxed text-brand-ink/70">Plan your reefer shipments, compare sailings and follow every milestone. A clearer journey for your fruit exports.</p><div className="mt-10 grid grid-cols-3 gap-3">{[{icon:Ship,title:"One workspace",text:"Every booking"},{icon:Snowflake,title:"Reefer care",text:"Cargo settings"},{icon:ShieldCheck,title:"Clear tracking",text:"Every milestone"}].map(({icon:Icon,title,text}) => <div key={title} className="rounded-2xl border border-brand-ink/10 bg-brand-ink/5 p-4"><Icon className="mb-4 size-5 text-brand-ink/70" aria-hidden /><p className="text-sm font-semibold">{title}</p><p className="mt-1 text-xs text-brand-ink/55">{text}</p></div>)}</div></div>
        <p className="relative text-xs text-brand-ink/50">FreshReefer · Your refrigerated export workspace</p>
      </section>
      <div className="flex items-center justify-center px-5 py-12 sm:px-10"><div className="page-enter w-full max-w-md">
        <div className="mb-10 lg:hidden"><Logo /></div>
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Welcome to FreshReefer</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground">Sign in</h1>
        <p className="mt-1.5 text-base text-muted-foreground">Book reefer containers for your fruit exports.</p>
        <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
          <TextField id="email" label="Email" type="email" inputMode="email" autoComplete="email" value={email} onChange={setEmail} error={errors.email} placeholder="you@company.com" />
          <div className="relative"><TextField id="password" label="Password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={setPassword} error={errors.password} /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-1 top-7 flex size-11 cursor-pointer items-center justify-center rounded-lg bg-card text-muted-foreground hover:text-primary" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}</button></div>
          <Button type="submit" variant="action" size="tap" className="w-full" disabled={!hydrated}>
            Sign in<ArrowRight aria-hidden />
          </Button>
        </form>
        <div className="mt-6 rounded-xl border border-warning-foreground/15 bg-warning/70 p-4 text-xs leading-relaxed text-warning-foreground"><p className="mb-1 font-semibold">Explore in demo mode</p>Any email and password will work. Bookings are simulated and saved only in this browser.</div>
      </div></div>
    </div>
  );
}
