import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader, meta, services } from "@/components/site";

const blurbs: Record<string, string> = {
  Hair: "Braids, silk presses, locs and treatments for every texture.",
  Nails: "Gel, acrylics, pedicures and delicate nail art.",
  Spa: "Massages, facials and scrubs to slow down and restore.",
  Wigs: "Installs, custom units and revamps that look natural.",
};

export const Route = createFileRoute("/services")({
  head: () => ({ meta: meta("Services — Hair, Nails, Spa & Wigs | Pearl Petals", "Explore hair, nail, spa and wig services at Pearl Petals Beauty & Spa.") }),
  component: () => (
    <SiteLayout>
      <PageHeader eyebrow="Services" title="Hair, Nails, Spa & Wigs" />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-2">
        {services.map((s) => (
          <div key={s.cat} className="rounded-3xl border border-border bg-card p-8">
            <h2 className="text-3xl text-primary">{s.cat}</h2>
            <p className="mt-2 text-muted-foreground">{blurbs[s.cat]}</p>
            <ul className="mt-4 space-y-1 text-sm">{s.items.map(([n]) => <li key={n}>· {n}</li>)}</ul>
          </div>
        ))}
      </section>
    </SiteLayout>
  ),
});
