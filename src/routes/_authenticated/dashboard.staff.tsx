import { createFileRoute } from "@tanstack/react-router";
import { Panel, Table, staff } from "@/components/dash";

export const Route = createFileRoute("/_authenticated/dashboard/staff")({
  component: () => (
    <Panel title="Staff">
      <Table head={["Name", "Role", "Shift"]} rows={staff.map((s) => [s.name, s.role, s.shift])} />
    </Panel>
  ),
});
