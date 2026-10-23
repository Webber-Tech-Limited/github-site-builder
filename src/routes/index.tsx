import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import svc from "@/assets/services.jpg";
import { SiteLayout, ContactSection, meta, services } from "@/components/site";
import { AboutSection, ServicesSection, PricingSection, StylesSection } from "@/components/sections";

export const Route = createFileRoute("/")({
  head: () => ({ meta: meta("Pearl Petals Beauty & Spa — Hair, Nails, Spa & Wigs", "Book hair, nails, spa treatments and wigs at Pearl Petals Beauty & Spa.") }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <section id="home" className="relative scroll-mt-20">
        <img src={hero} alt="Client relaxing at Pearl Petals spa" width={1600} height={1008} className="h-[78vh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-transparent" />
        <div className="absolute inset-0 mx-auto flex max-w-6xl flex-col justify-center px-6 text-background">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Beauty & Spa</p>
          <h1 className="mt-4 max-w-xl text-6xl md:text-7xl">Bloom into your most radiant self.</h1>
          <div className="mt-8 flex gap-3">
            <a href="#contact" className="rounded-full bg-primary px-6 py-3 text-primary-foreground">Book a visit</a>
            <a href="#styles" className="rounded-full border border-background px-6 py-3">Try a hairstyle</a>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-2 md:items-center">
        <img src={svc} alt="Nails and wig" loading="lazy" width={1200} height={912} className="rounded-3xl" />
        <div>
          <h2 className="text-4xl">Four rituals, one sanctuary</h2>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {services.map((s) => (
              <a key={s.cat} href="#services" className="rounded-2xl border border-border bg-card p-6 hover:border-primary">
                <p className="font-display text-2xl text-primary">{s.cat}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.items.length} treatments</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <AboutSection />
      <ServicesSection />
      <PricingSection />
      <StylesSection />
      <ContactSection />
    </SiteLayout>
  );
}
