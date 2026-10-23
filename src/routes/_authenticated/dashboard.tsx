import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { meta } from "@/components/site";

const items = [
  ["/dashboard", "Bookings"],
  ["/dashboard/staff", "Staff"],
  ["/dashboard/schedules", "Schedules"],
  ["/dashboard/reports", "Reports"],
  ["/dashboard/settings", "Settings"],
] as const;

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: meta("Dashboard — Pearl Petals", "Manage bookings, staff, schedules and reports.") }),
  component: () => (
    <div className="flex min-h-screen bg-background">
      <aside className="w-56 shrink-0 bg-sidebar p-6 text-sidebar-foreground">
        <Link to="/" className="font-display text-2xl text-sidebar-primary">Pearl Petals</Link>
        <nav className="mt-8 flex flex-col gap-1">
          {items.map(([to, l]) => (
            <Link key={to} to={to} activeOptions={{ exact: true }} className="rounded-lg px-3 py-2 hover:bg-sidebar-accent" activeProps={{ className: "bg-sidebar-accent text-sidebar-primary" }}>{l}</Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-10"><Outlet /></main>
    </div>
  ),
});
