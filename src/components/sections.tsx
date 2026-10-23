import { useState } from "react";
import { services } from "@/components/site";

const blurbs: Record<string, string> = {
  Hair: "Braids, silk presses, locs and treatments for every texture.",
  Nails: "Gel, acrylics, pedicures and delicate nail art.",
  Spa: "Massages, facials and scrubs to slow down and restore.",
  Wigs: "Installs, custom units and revamps that look natural.",
};

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 pt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Our story</p>
        <h2 className="mt-2 text-4xl md:text-5xl">Care, crafted like a pearl.</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Pearl Petals is a calm, welcoming salon and spa where skilled stylists, nail artists and therapists treat every client with patience and detail.
        </p>
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-14 md:grid-cols-3">
        {([
          ["Skilled team", "Trained stylists for natural hair, braids, wigs and nails."],
          ["Quality products", "Gentle, salon-grade products for every hair and skin type."],
          ["Your time matters", "Online booking and on-time appointments."],
        ] as const).map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-8">
            <h3 className="text-2xl text-primary">{t}</h3>
            <p className="mt-2 text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 pt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Services</p>
        <h2 className="mt-2 text-4xl md:text-5xl">Hair, Nails, Spa & Wigs</h2>
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-14 md:grid-cols-2">
        {services.map((s) => (
          <div key={s.cat} className="rounded-3xl border border-border bg-card p-8">
            <h3 className="text-3xl text-primary">{s.cat}</h3>
            <p className="mt-2 text-muted-foreground">{blurbs[s.cat]}</p>
            <ul className="mt-4 space-y-1 text-sm">{s.items.map(([n]) => <li key={n}>· {n}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 pt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Pricing</p>
        <h2 className="mt-2 text-4xl md:text-5xl">Simple, honest prices</h2>
        <p className="mt-4 text-muted-foreground">All prices in Kenyan shillings.</p>
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-14 md:grid-cols-2">
        {services.map((s) => (
          <div key={s.cat} className="rounded-3xl border border-border bg-card p-8">
            <h3 className="text-3xl text-primary">{s.cat}</h3>
            <ul className="mt-4 divide-y divide-border">
              {s.items.map(([n, p]) => (
                <li key={n} className="flex justify-between py-3"><span>{n}</span><span className="font-semibold">KES {p.toLocaleString()}</span></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const looks = [
  { name: "Knotless braids", length: "Long", time: "5 hrs", vibe: "Protective" },
  { name: "Silk press", length: "Medium", time: "2 hrs", vibe: "Sleek" },
  { name: "Body-wave wig", length: "Long", time: "1.5 hrs", vibe: "Glam" },
  { name: "Tapered afro", length: "Short", time: "1 hr", vibe: "Natural" },
  { name: "Goddess locs", length: "Long", time: "6 hrs", vibe: "Boho" },
  { name: "Pixie cut", length: "Short", time: "1 hr", vibe: "Bold" },
];

export function StylesSection() {
  const [len, setLen] = useState("All");
  const [pick, setPick] = useState<string | null>(null);
  const shown = looks.filter((l) => len === "All" || l.length === len);
  return (
    <section id="styles" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 pt-20">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Hair styling model</p>
        <h2 className="mt-2 text-4xl md:text-5xl">Find your next look</h2>
        <p className="mt-4 text-muted-foreground">Filter by length, choose a style, then book it.</p>
      </div>
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex gap-2">
          {["All", "Short", "Medium", "Long"].map((l) => (
            <button key={l} onClick={() => setLen(l)} className={`rounded-full border px-4 py-2 text-sm ${len === l ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{l}</button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {shown.map((l) => (
            <button key={l.name} onClick={() => setPick(l.name)} className={`rounded-3xl border bg-card p-8 text-left ${pick === l.name ? "border-primary ring-2 ring-ring" : "border-border"}`}>
              <h3 className="text-2xl text-primary">{l.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{l.length} · {l.time} · {l.vibe}</p>
            </button>
          ))}
        </div>
        {pick && (
          <div className="mt-8 flex items-center justify-between rounded-2xl bg-secondary p-6">
            <p>Selected: <strong>{pick}</strong></p>
            <a href="#contact" className="rounded-full bg-primary px-5 py-2 text-primary-foreground">Book this style</a>
          </div>
        )}
      </div>
    </section>
  );
}
