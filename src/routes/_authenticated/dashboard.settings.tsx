import { createFileRoute } from "@tanstack/react-router";
import { Panel } from "@/components/dash";

export const Route = createFileRoute("/_authenticated/dashboard/settings")({
  component: () => (
    <Panel title="Settings">
      <div className="max-w-lg space-y-4">
        {[["Salon name", "Pearl Petals Beauty & Spa"], ["Phone", "+254 700 000 000"], ["Opening hours", "Mon–Sat 8am–8pm"]].map(([l, v]) => (
          <label key={l} className="block text-sm">{l}
            <input defaultValue={v} className="mt-1 w-full rounded-xl border border-input bg-card px-4 py-3" />
          </label>
        ))}
      </div>
    </Panel>
  ),
});
