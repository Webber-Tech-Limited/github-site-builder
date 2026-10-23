import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader, ContactSection, meta } from "@/components/site";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: meta("Contact & Booking — Pearl Petals Beauty & Spa", "Book an appointment or get in touch with Pearl Petals Beauty & Spa.") }),
  component: Contact,
});

function Contact() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Contact" title="Book your visit" text="Send a request and we'll confirm your slot." />
      <ContactSection />
    </SiteLayout>
  );
}
