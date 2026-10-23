import { createFileRoute } from "@tanstack/react-router";
import { Panel } from "@/components/dash";

const stats = [["Bookings this week", "42"], ["Revenue this week", "KES 118,500"], ["New clients", "11"], ["Top service", "Knotless braids"]];

export const Route = createFileRoute("/_authenticated/dashboard/reports")({
  component: () => (
    <Panel title="Reports">
      <div className="grid gap-6 md:grid-cols-4">
        {stats.map(([l, v]) => (
          <div key={l} className="rounded-2xl border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">{l}</p>
            <p className="mt-2 font-display text-3xl text-primary">{v}</p>
          </div>
        ))}
      </div>
    </Panel>
  ),
});
