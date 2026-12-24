import { createFileRoute } from "@tanstack/react-router";
import { LogOut, RotateCcw } from "lucide-react";
import { DemoBox, PageHeading } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/format";
import { authStore, receiversStore, resetDemoData, useStore } from "@/lib/store";

export const Route = createFileRoute("/_portal/profile")({
  head: () => pageHead("Profile", "Your account and saved receivers."),
  component: ProfilePage,
});

function ProfilePage() {
  const user = useStore(authStore);
  const receivers = useStore(receiversStore);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <PageHeading title="Profile" />
      <section className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-6">
        <h2 className="text-lg font-bold text-foreground">Account</h2>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Signed in as</p>
        <p data-testid="profile-email" className="break-words text-base font-semibold text-foreground">
          {user?.email}
        </p>
        <Button variant="outline" size="tap" className="mt-4 w-full sm:w-auto" onClick={() => authStore.set(null)}>
          <LogOut aria-hidden />
          Sign out
        </Button>
      </section>

      <section className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-6">
        <h2 className="text-lg font-bold text-foreground">Saved receivers</h2>
        {receivers.length === 0 ? (
          <p className="mt-2 text-base text-muted-foreground">No saved receivers yet.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {receivers.map((receiver) => (
              <li key={receiver.consigneeName} className="rounded-xl bg-muted p-4">
                <p className="text-base font-bold text-foreground">{receiver.consigneeName}</p>
                <p className="text-sm text-muted-foreground">
                  {receiver.address}, {receiver.country}
                </p>
                <p className="mt-1 break-words text-sm text-muted-foreground">
                  {receiver.contactPerson}, {receiver.phone}, {receiver.email}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <DemoBox>
        <p className="mb-3 text-sm text-warning-foreground">Clear your bookings, drafts and receivers and bring back the three sample bookings.</p>
        <Button variant="default" size="tap" className="w-full sm:w-auto" onClick={resetDemoData}>
          <RotateCcw aria-hidden />
          Demo: reset data
        </Button>
      </DemoBox>
    </div>
  );
}
