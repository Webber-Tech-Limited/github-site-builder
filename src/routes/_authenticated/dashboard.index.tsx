import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Panel } from "@/components/dash";

export const Route = createFileRoute("/_authenticated/dashboard/")({
  component: Bookings,
});

const statuses = ["Pending", "Confirmed", "Done", "Cancelled"];

function Bookings() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["bookings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("bookings").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  async function setStatus(id: string, status: string) {
    await supabase.from("bookings").update({ status }).eq("id", id);
    qc.invalidateQueries({ queryKey: ["bookings"] });
  }

  return (
    <Panel title="Booking requests">
      {isLoading ? <p className="text-muted-foreground">Loading…</p> : !data?.length ? (
        <p className="text-muted-foreground">No booking requests yet. They'll appear here as soon as someone books on the website.</p>
      ) : (
        <table className="w-full overflow-hidden rounded-2xl border border-border bg-card text-sm">
          <thead className="bg-muted text-left"><tr>{["Received", "Name", "Phone", "Service", "Preferred time", "Notes", "Status"].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {data.map((b) => (
              <tr key={b.id} className="border-t border-border align-top">
                <td className="px-4 py-3 whitespace-nowrap">{new Date(b.created_at).toLocaleString()}</td>
                <td className="px-4 py-3">{b.name}</td>
                <td className="px-4 py-3"><a href={`tel:${b.phone}`} className="text-primary">{b.phone}</a></td>
                <td className="px-4 py-3">{b.service}</td>
                <td className="px-4 py-3 whitespace-nowrap">{new Date(b.preferred_at).toLocaleString()}</td>
                <td className="px-4 py-3 max-w-xs">{b.notes}</td>
                <td className="px-4 py-3">
                  <select value={b.status} onChange={(e) => setStatus(b.id, e.target.value)} className="rounded-lg border border-input bg-card px-2 py-1">
                    {statuses.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Panel>
  );
}
