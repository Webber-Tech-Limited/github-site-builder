import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader, meta, services } from "@/components/site";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: meta("Pricing — Pearl Petals Beauty & Spa", "Transparent prices for hair, nails, spa and wig services.") }),
  component: () => (
    <SiteLayout>
      <PageHeader eyebrow="Pricing" title="Simple, honest prices" text="All prices in Kenyan shillings." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-2">
        {services.map((s) => (
          <div key={s.cat} className="rounded-3xl border border-border bg-card p-8">
            <h2 className="text-3xl text-primary">{s.cat}</h2>
            <ul className="mt-4 divide-y divide-border">
              {s.items.map(([n, p]) => (
                <li key={n} className="flex justify-between py-3"><span>{n}</span><span className="font-semibold">KES {p.toLocaleString()}</span></li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </SiteLayout>
  ),
});
