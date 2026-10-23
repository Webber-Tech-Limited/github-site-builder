import { createFileRoute } from "@tanstack/react-router";
import { Panel, Table, bookings } from "@/components/dash";

export const Route = createFileRoute("/_authenticated/dashboard/")({
  component: () => (
    <Panel title="Bookings">
      <Table head={["Client", "Service", "Staff", "Time", "Status"]} rows={bookings.map((b) => [b.client, b.service, b.staff, b.time, b.status])} />
    </Panel>
  ),
});
