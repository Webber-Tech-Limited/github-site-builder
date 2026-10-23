import type { ReactNode } from "react";

export const bookings = [
  { client: "Amina W.", service: "Knotless braids", staff: "Grace", time: "Today 09:00", status: "Confirmed" },
  { client: "Faith K.", service: "Gel manicure", staff: "Joy", time: "Today 11:30", status: "Pending" },
  { client: "Mercy O.", service: "Swedish massage", staff: "Esther", time: "Today 14:00", status: "Confirmed" },
  { client: "Lucy N.", service: "Wig install", staff: "Grace", time: "Tomorrow 10:00", status: "Pending" },
];
export const staff = [
  { name: "Grace", role: "Senior stylist", shift: "Mon–Fri 8–5" },
  { name: "Joy", role: "Nail technician", shift: "Tue–Sat 10–7" },
  { name: "Esther", role: "Spa therapist", shift: "Wed–Sun 9–6" },
];

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h1 className="text-4xl">{title}</h1>
      <div className="mt-8">{children}</div>
    </div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <table className="w-full overflow-hidden rounded-2xl border border-border bg-card text-sm">
      <thead className="bg-muted text-left"><tr>{head.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-border">{r.map((c, j) => <td key={j} className="px-4 py-3">{c}</td>)}</tr>)}</tbody>
    </table>
  );
}
