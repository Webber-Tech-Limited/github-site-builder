import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type React from "react";
import type { ReactNode } from "react";

const nav = [
  { to: "/", hash: "home", label: "Home" },
  { to: "/", hash: "about", label: "About" },
  { to: "/", hash: "services", label: "Services" },
  { to: "/", hash: "pricing", label: "Pricing" },
  { to: "/", hash: "styles", label: "Style Studio" },
  { to: "/", hash: "contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <Link to="/" className="font-display text-2xl text-primary">Pearl Petals</Link>
          <nav className="flex flex-wrap gap-5 text-sm">
            {nav.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                hash={n.hash}
                activeOptions={{ exact: true, includeHash: true }}
                className="text-muted-foreground hover:text-primary"
                activeProps={{ className: "text-primary font-semibold" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <Link to="/dashboard" className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground">Dashboard</Link>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-24 border-t border-border bg-muted">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-muted-foreground">
          <p className="font-display text-xl text-foreground">Pearl Petals Beauty & Spa</p>
          <p className="mt-2">Hair · Nails · Spa · Wigs — Nairobi</p>
        </div>
      </footer>
    </div>
  );
}

export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="bg-pearl">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
        <h1 className="mt-3 text-5xl md:text-6xl text-foreground">{title}</h1>
        {text && <p className="mt-4 max-w-xl text-muted-foreground">{text}</p>}
      </div>
    </section>
  );
}

export const services = [
  { cat: "Hair", items: [["Wash & blow-dry", 1500], ["Knotless braids", 4500], ["Silk press", 3000], ["Locs retwist", 2500]] },
  { cat: "Nails", items: [["Gel manicure", 1200], ["Acrylic full set", 2500], ["Pedicure", 1500], ["Nail art (per set)", 800]] },
  { cat: "Spa", items: [["Swedish massage (60 min)", 4000], ["Facial", 3500], ["Body scrub", 3000], ["Waxing", 1000]] },
  { cat: "Wigs", items: [["Wig install", 2500], ["Custom unit", 15000], ["Wig revamp", 2000], ["Frontal styling", 1800]] },
] as const;

export const meta = (title: string, description: string) => [
  { title },
  { name: "description", content: description },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
];

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const field = "w-full rounded-xl border border-input bg-card px-4 py-3";
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setError("");
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase.from("bookings").insert({
      name: String(f.get("name")).trim(),
      phone: String(f.get("phone")).trim(),
      service: String(f.get("service")),
      preferred_at: new Date(String(f.get("when"))).toISOString(),
      notes: String(f.get("notes") || "").trim() || null,
    });
    setBusy(false);
    if (error) setError("Sorry, we couldn't send your request. Please try again or call us.");
    else setSent(true);
  }
  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Contact</p>
        <h2 className="mt-2 text-4xl">Book your visit</h2>
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 md:grid-cols-2">
        {sent ? (
          <p className="rounded-2xl bg-secondary p-8 text-lg">Thank you! We'll be in touch shortly to confirm.</p>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <input name="name" required maxLength={120} placeholder="Your name" className={field} />
            <input name="phone" required maxLength={40} type="tel" placeholder="Phone number" className={field} />
            <select name="service" className={field}>{services.flatMap((s) => s.items.map(([n]) => <option key={n}>{s.cat} — {n}</option>))}</select>
            <input name="when" type="datetime-local" required className={field} />
            <textarea name="notes" maxLength={2000} placeholder="Notes" className={field} rows={3} />
            {error && <p className="text-sm text-destructive">{error}</p>}
            <button disabled={busy} className="rounded-full bg-primary px-6 py-3 text-primary-foreground disabled:opacity-60">{busy ? "Sending…" : "Request booking"}</button>
          </form>
        )}
        <div className="space-y-3 text-muted-foreground">
          <p><span className="text-foreground font-semibold">Location:</span> Nairobi, Kenya</p>
          <p><span className="text-foreground font-semibold">Phone:</span> +254 700 000 000</p>
          <p><span className="text-foreground font-semibold">Hours:</span> Mon–Sat 8am–8pm, Sun 10am–6pm</p>
        </div>
      </div>
    </section>
  );
}
