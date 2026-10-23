import { createFileRoute } from "@tanstack/react-router";
import { Panel, bookings, staff } from "@/components/dash";

export const Route = createFileRoute("/_authenticated/dashboard/schedules")({
  component: () => (
    <Panel title="Schedules">
      <div className="grid gap-6 md:grid-cols-3">
        {staff.map((s) => (
          <div key={s.name} className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-2xl text-primary">{s.name}</h2>
            <p className="text-sm text-muted-foreground">{s.shift}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {bookings.filter((b) => b.staff === s.name).map((b) => <li key={b.time}>{b.time} — {b.service}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  ),
});
