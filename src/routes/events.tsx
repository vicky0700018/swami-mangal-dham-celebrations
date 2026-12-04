import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useData, EVENT_TYPES } from "@/lib/store";
import { PageBanner, SmartImage, Reveal, btnPrimary } from "@/components/site";

const head = (title: string, description: string) => () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] });

export const Route = createFileRoute("/events")({
  head: head("Events & Celebrations | Swami Mangal Dham", "Weddings, engagements, haldi, birthdays, naming ceremonies, cultural programs and family functions."),
  component: Events,
});

const typeFor = (title: string, subtitle: string) => EVENT_TYPES.find((t) => t.toLowerCase().includes(subtitle.toLowerCase().split(" ")[0]!) || t.toLowerCase().includes(title.toLowerCase().split(" ")[0]!)) ?? title;

function Events() {
  const { events } = useData();
  return (
    <>
      <PageBanner title="Events & Celebrations" subtitle="Every tradition, every milestone — celebrated with grace." image="/images/haldi.jpg" />
      <section className="mx-auto max-w-7xl space-y-20 px-6 py-24">
        {events.length === 0 && <p className="text-center text-muted-foreground">Events will be listed here soon.</p>}
        {events.map((e, i) => (
          <Reveal key={e.id}>
            <article id={e.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2">
              <div className={`group overflow-hidden rounded-[2rem] shadow-elegant ${i % 2 ? "lg:order-2" : ""}`}><SmartImage src={e.image} alt={e.title} className="aspect-[4/3] transition-transform duration-700 group-hover:scale-105" /></div>
              <div>
                <p className="font-serif text-6xl text-accent/40">{String(i + 1).padStart(2, "0")}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-accent">{e.subtitle}</p>
                <h2 className="mt-2 text-4xl font-semibold text-primary md:text-5xl">{e.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{e.description}</p>
                <Link to="/contact" search={{ event: typeFor(e.title, e.subtitle) }} className={`mt-8 ${btnPrimary}`}>Enquire for {e.subtitle} <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
