import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader, meta } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: meta("About — Pearl Petals Beauty & Spa", "Our story, our stylists and the care behind every Pearl Petals visit.") }),
  component: () => (
    <SiteLayout>
      <PageHeader eyebrow="Our story" title="Care, crafted like a pearl." text="Pearl Petals is a calm, welcoming salon and spa where skilled stylists, nail artists and therapists treat every client with patience and detail." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-3">
        {[["Skilled team", "Trained stylists for natural hair, braids, wigs and nails."], ["Quality products", "Gentle, salon-grade products for every hair and skin type."], ["Your time matters", "Online booking and on-time appointments."]].map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-8">
            <h3 className="text-2xl text-primary">{t}</h3>
            <p className="mt-2 text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>
    </SiteLayout>
  ),
});
