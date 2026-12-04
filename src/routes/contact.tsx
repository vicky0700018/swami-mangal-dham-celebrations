import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { useData, waLink } from "@/lib/store";
import { PageBanner, EnquiryForm, MapBlock, WhatsAppIcon, btnPrimary, btnGold } from "@/components/site";

const head = (title: string, description: string) => () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] });

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { event?: string } => (typeof s["event"] === "string" ? { event: s["event"] } : {}),
  head: head("Contact Us | Swami Mangal Dham", "Call 7498422234 or 9860807743, or send an enquiry to book Swami Mangal Dham."),
  component: Contact,
});

function Contact() {
  const { contact } = useData();
  const { event } = Route.useSearch();
  return (
    <>
      <PageBanner title="Contact Us" subtitle="We'd love to hear about your celebration." image="/images/haldi.jpg" />
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <div className="rounded-2xl bg-royal p-8 text-primary-foreground shadow-elegant">
            <h2 className="text-3xl">Swami Mangal Dham</h2>
            <p className="mt-4 flex gap-3 text-primary-foreground/80"><MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />{contact.address}</p>
            <div className="mt-5 space-y-2">
              <a href={`tel:${contact.phone1}`} className="flex items-center gap-3 text-lg hover:text-accent"><Phone className="h-5 w-5 text-accent" />{contact.phone1}</a>
              <a href={`tel:${contact.phone2}`} className="flex items-center gap-3 text-lg hover:text-accent"><Phone className="h-5 w-5 text-accent" />{contact.phone2}</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`tel:${contact.phone1}`} className={btnGold}><Phone className="h-4 w-4" />Call Now</a>
              <a href={waLink(contact.whatsapp, `Hello Swami Mangal Dham, I would like to enquire about ${event ?? "booking the venue"}.`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-accent px-7 py-3 text-sm transition hover:bg-accent/20"><WhatsAppIcon />WhatsApp Enquiry</a>
            </div>
          </div>
          <MapBlock />
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">Enquiry Form</p>
          <h2 className="mb-6 text-4xl font-semibold text-primary">Plan Your Celebration</h2>
          <EnquiryForm initialEvent={event ?? ""} />
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapQuery)}`} target="_blank" rel="noreferrer" className={`mt-6 ${btnPrimary}`}><MapPin className="h-4 w-4" />Open in Google Maps</a>
        </div>
      </section>
    </>
  );
}
