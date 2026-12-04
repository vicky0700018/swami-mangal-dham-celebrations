import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Phone, Heart, Users, Landmark, Flower2, Route as RouteIcon, Star } from "lucide-react";
import { useData } from "@/lib/store";
import { SmartImage, Reveal, SectionTitle, Ornament, EnquiryForm, MapBlock, btnGold, btnOutline, btnPrimary } from "@/components/site";

const head = (title: string, description: string) => () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] });

export const Route = createFileRoute("/")({
  head: head("Swami Mangal Dham | Wedding & Event Venue in Kolhapur", "Celebrate weddings, engagements, haldi, birthdays and cultural events at Swami Mangal Dham on the Kolhapur–Ratnagiri Highway."),
  component: Home,
});

const ICONS = [Landmark, Flower2, Users, Star, Heart];

function Home() {
  const { content, events, gallery, contact, settings } = useData();
  return (
    <>
      <section className="relative -mt-px h-[92vh] min-h-[560px]">
        <SmartImage src={settings.heroImage} alt="Decorated wedding mandap at Swami Mangal Dham" eager className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-linear-to-r from-primary/95 via-primary/70 to-primary/20" />
        <div className="relative mx-auto flex h-full max-w-7xl items-center px-6">
          <div className="max-w-2xl text-primary-foreground page-enter">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/50 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-accent">Wedding Destination · Kolhapur</p>
            <h1 className="text-5xl font-semibold leading-[1.05] md:text-7xl">{content.heroTitle}</h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">{content.heroSubtitle}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/facilities" className={btnGold}>Explore Our Venue <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/contact" className={`${btnOutline} text-primary-foreground`}>Plan Your Celebration</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <Reveal className="relative">
          <SmartImage src="/images/wedding-stage.jpg" alt="Wedding reception stage" className="aspect-[4/5] rounded-[2rem] shadow-elegant" />
          <div className="absolute -bottom-6 -right-4 hidden w-56 rounded-2xl bg-royal p-6 text-primary-foreground shadow-elegant md:block">
            <p className="font-serif text-2xl">Every ritual.</p><p className="font-serif text-2xl text-accent">Every smile.</p>
          </div>
        </Reveal>
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">Welcome to Swami Mangal Dham</p>
          <h2 className="text-4xl font-semibold text-primary md:text-5xl">{content.welcomeTitle}</h2>
          <div className="my-6 flex"><Ornament /></div>
          <p className="text-lg leading-relaxed text-muted-foreground">{content.welcomeText}</p>
          <Link to="/about" className={`mt-8 ${btnPrimary}`}>Discover Our Story <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Events & Celebrations" title="Occasions We Celebrate" text="From sacred wedding rituals to joyful family milestones." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {events.map((e) => (
              <Reveal key={e.id}>
                <article className="group h-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-elegant">
                  <div className="overflow-hidden"><SmartImage src={e.image} alt={e.title} className="aspect-[4/3] transition-transform duration-700 group-hover:scale-110" /></div>
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-widest text-accent">{e.subtitle}</p>
                    <h3 className="mt-1 text-2xl font-semibold text-primary">{e.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{e.short}</p>
                    <Link to="/events" hash={e.id} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all">Explore <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-royal py-24 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle light eyebrow="Venue Highlights" title="A Setting Made for Celebration" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {content.highlights.map((h, i) => { const I = ICONS[i % ICONS.length]!; return (
              <Reveal key={h.id}><div className="h-full rounded-2xl border border-accent/25 bg-primary-foreground/5 p-6 text-center transition hover:border-accent hover:bg-primary-foreground/10">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold text-primary"><I className="h-6 w-6" /></span>
                <h3 className="mt-5 text-xl">{h.title}</h3><p className="mt-2 text-sm text-primary-foreground/75">{h.text}</p>
              </div></Reveal>
            ); })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle eyebrow="Gallery" title="Moments Captured" text="A glimpse of weddings, haldi, engagements and celebrations." />
        <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
          {gallery.slice(0, 6).map((g, i) => (
            <Reveal key={g.id} className={i === 0 ? "col-span-2 row-span-2" : i === 3 ? "md:col-span-2" : ""}>
              <Link to="/gallery" className="group relative block h-full overflow-hidden rounded-2xl">
                <SmartImage src={g.image} alt={g.title} className="h-full transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 flex items-end bg-linear-to-t from-primary/80 to-transparent p-4 opacity-0 transition group-hover:opacity-100"><span className="font-serif text-xl text-primary-foreground">{g.title}</span></div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center"><Link to="/gallery" className={btnPrimary}>View Full Gallery <ArrowRight className="h-4 w-4" /></Link></div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">Why Choose Us</p>
            <h2 className="text-4xl font-semibold text-primary md:text-5xl">Why Families Choose Swami Mangal Dham</h2>
            <ul className="mt-8 space-y-4">
              {["Ideal for many types of celebrations", "Convenient highway-side location", "A beautiful celebration atmosphere", "Suited to family and cultural gatherings", "A destination for memorable occasions"].map((t) => (
                <li key={t} className="flex items-center gap-4 rounded-xl bg-card p-4 shadow-sm"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold text-primary"><Heart className="h-4 w-4" /></span><span>{t}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="grid grid-cols-2 gap-4">
            <SmartImage src="/images/haldi.jpg" alt="Haldi decoration" className="aspect-[3/4] rounded-2xl shadow-elegant" />
            <SmartImage src={events[1]?.image ?? "/images/hero-mandap.jpg"} alt="Engagement decor" className="mt-12 aspect-[3/4] rounded-2xl shadow-elegant" />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle eyebrow="Location" title="Find Us on the Highway" />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
          <Reveal className="rounded-2xl bg-royal p-8 text-primary-foreground shadow-elegant">
            <MapPin className="h-8 w-8 text-accent" />
            <h3 className="mt-4 text-3xl">Swami Mangal Dham</h3>
            <p className="mt-3 text-primary-foreground/80">{contact.address}</p>
            <div className="mt-6 space-y-2">
              <a href={`tel:${contact.phone1}`} className="flex items-center gap-2 hover:text-accent"><Phone className="h-4 w-4 text-accent" />{contact.phone1}</a>
              <a href={`tel:${contact.phone2}`} className="flex items-center gap-2 hover:text-accent"><Phone className="h-4 w-4 text-accent" />{contact.phone2}</a>
            </div>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapQuery)}`} target="_blank" rel="noreferrer" className={`mt-8 ${btnGold}`}><RouteIcon className="h-4 w-4" />Get Directions</a>
          </Reveal>
          <Reveal><MapBlock /></Reveal>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-4xl px-6">
          <SectionTitle eyebrow="Enquire" title={content.ctaTitle} text={content.ctaText} />
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
