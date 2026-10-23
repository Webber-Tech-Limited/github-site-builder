import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHeader, meta, services } from "@/components/site";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: meta("Contact & Booking — Pearl Petals Beauty & Spa", "Book an appointment or get in touch with Pearl Petals Beauty & Spa.") }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const field = "w-full rounded-xl border border-input bg-card px-4 py-3";
  return (
    <SiteLayout>
      <PageHeader eyebrow="Contact" title="Book your visit" text="Send a request and we'll confirm your slot." />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2">
        {sent ? (
          <p className="rounded-2xl bg-secondary p-8 text-lg">Thank you! We'll be in touch shortly to confirm.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
            <input required placeholder="Your name" className={field} />
            <input required type="tel" placeholder="Phone number" className={field} />
            <select className={field}>{services.flatMap((s) => s.items.map(([n]) => <option key={n}>{s.cat} — {n}</option>))}</select>
            <input type="datetime-local" required className={field} />
            <textarea placeholder="Notes" className={field} rows={3} />
            <button className="rounded-full bg-primary px-6 py-3 text-primary-foreground">Request booking</button>
          </form>
        )}
        <div className="space-y-3 text-muted-foreground">
          <p><span className="text-foreground font-semibold">Location:</span> Nairobi, Kenya</p>
          <p><span className="text-foreground font-semibold">Phone:</span> +254 700 000 000</p>
          <p><span className="text-foreground font-semibold">Hours:</span> Mon–Sat 8am–8pm, Sun 10am–6pm</p>
        </div>
      </section>
    </SiteLayout>
  );
}
