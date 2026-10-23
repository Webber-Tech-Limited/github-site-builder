import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHeader, meta } from "@/components/site";

const looks = [
  { name: "Knotless braids", length: "Long", time: "5 hrs", vibe: "Protective" },
  { name: "Silk press", length: "Medium", time: "2 hrs", vibe: "Sleek" },
  { name: "Body-wave wig", length: "Long", time: "1.5 hrs", vibe: "Glam" },
  { name: "Tapered afro", length: "Short", time: "1 hr", vibe: "Natural" },
  { name: "Goddess locs", length: "Long", time: "6 hrs", vibe: "Boho" },
  { name: "Pixie cut", length: "Short", time: "1 hr", vibe: "Bold" },
];

export const Route = createFileRoute("/styles")({
  head: () => ({ meta: meta("Style Studio — Pearl Petals Hair Styling Model", "Browse hairstyles, pick your look and book it at Pearl Petals.") }),
  component: Styles,
});

function Styles() {
  const [len, setLen] = useState("All");
  const [pick, setPick] = useState<string | null>(null);
  const shown = looks.filter((l) => len === "All" || l.length === len);
  return (
    <SiteLayout>
      <PageHeader eyebrow="Hair styling model" title="Find your next look" text="Filter by length, choose a style, then book it." />
      <section className="mx-auto max-w-6xl px-6 py-12">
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
            <Link to="/contact" className="rounded-full bg-primary px-5 py-2 text-primary-foreground">Book this style</Link>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
