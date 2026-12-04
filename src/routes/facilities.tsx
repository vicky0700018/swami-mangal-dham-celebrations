import { createFileRoute, Link } from "@tanstack/react-router";
import { useData } from "@/lib/store";
import { PageBanner, SmartImage, Reveal, SectionTitle, btnGold } from "@/components/site";

const head = (title: string, description: string) => () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] });

export const Route = createFileRoute("/facilities")({
  head: head("Facilities | Swami Mangal Dham", "Explore the celebration spaces and arrangements at Swami Mangal Dham."),
  component: Facilities,
});

function Facilities() {
  const { facilities } = useData();
  return (
    <>
      <PageBanner title="Facilities" subtitle="Thoughtful spaces and arrangements for your celebration." image="/images/wedding-stage.jpg" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle eyebrow="Our Venue" title="Spaces for Every Occasion" text="Please contact us for the specific arrangements available for your date." />
        {facilities.length === 0 && <p className="text-center text-muted-foreground">Facility details will be added soon.</p>}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => (
            <Reveal key={f.id}><article className="group h-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:-translate-y-1.5 hover:shadow-elegant">
              <div className="overflow-hidden"><SmartImage src={f.image} alt={f.title} className="aspect-[16/10] transition-transform duration-700 group-hover:scale-110" /></div>
              <div className="p-7"><h3 className="text-2xl font-semibold text-primary">{f.title}</h3><p className="mt-3 text-muted-foreground">{f.description}</p></div>
            </article></Reveal>
          ))}
        </div>
      </section>
      <section className="bg-royal py-20 text-center text-primary-foreground">
        <h2 className="text-4xl">Visit the Venue in Person</h2>
        <p className="mx-auto mt-3 max-w-xl px-6 text-primary-foreground/80">Walk through the spaces and discuss your celebration with our team.</p>
        <Link to="/contact" className={`mt-8 ${btnGold}`}>Schedule a Visit</Link>
      </section>
    </>
  );
}
