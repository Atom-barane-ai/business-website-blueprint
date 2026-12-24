import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function BookingNotFound({ reference }: { reference: string }) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-border bg-muted p-8 text-center">
      <h1 className="text-xl font-bold text-foreground">Booking not found</h1>
      <p className="mt-1.5 text-base text-muted-foreground">We could not find booking {reference} on this device.</p>
      <Button asChild variant="action" size="tap" className="mt-5">
        <Link to="/bookings">Go to My Bookings</Link>
      </Button>
    </div>
  );
}
