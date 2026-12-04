import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, HandHeart, Sparkles } from "lucide-react";
import { useData } from "@/lib/store";
import { PageBanner, SmartImage, Reveal, SectionTitle, btnPrimary } from "@/components/site";

const head = (title: string, description: string) => () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] });

export const Route = createFileRoute("/about")({
  head: head("About Us | Swami Mangal Dham", "Learn about Swami Mangal Dham, a wedding and celebration venue near Kolhapur."),
  component: About,
});

function About() {
  const { content, events } = useData();
  const blocks = [
    { icon: Eye, title: "Our Vision", text: content.aboutVision },
    { icon: HandHeart, title: "Our Commitment", text: content.aboutCommitment },
    { icon: Sparkles, title: "Celebrations & Experiences", text: content.aboutExperiences },
  ];
  return (
    <>
      <PageBanner title="About Us" subtitle="A celebration destination on the Kolhapur–Ratnagiri Highway." image="/images/wedding-stage.jpg" />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <Reveal><SmartImage src="/images/hero-mandap.jpg" alt="Wedding mandap" className="aspect-[4/3] rounded-[2rem] shadow-elegant" /></Reveal>
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">Introduction</p>
          <h2 className="text-4xl font-semibold text-primary md:text-5xl">Welcome to Swami Mangal Dham</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{content.aboutIntro}</p>
        </Reveal>
      </section>
      <section className="bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3">
          {blocks.map((b) => (
            <Reveal key={b.title}><div className="h-full rounded-2xl border border-border bg-card p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-elegant">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-royal text-accent"><b.icon /></span>
              <h3 className="mt-5 text-3xl text-primary">{b.title}</h3><p className="mt-3 text-muted-foreground">{b.text}</p>
            </div></Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle eyebrow="For Families" title="Why Families Can Choose This Venue" />
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal className="grid grid-cols-2 gap-4">
            <SmartImage src="/images/haldi.jpg" alt="Haldi ceremony" className="aspect-square rounded-2xl" />
            <SmartImage src={events[3]?.image ?? "/images/haldi.jpg"} alt="Birthday celebration" className="aspect-square rounded-2xl" />
          </Reveal>
          <Reveal className="space-y-4">
            {["Suitable for weddings, engagements, haldi, naming ceremonies, birthdays and cultural programs.", "Conveniently located on the Kolhapur–Ratnagiri Highway at Thamkewadi Phata.", "A warm and welcoming environment for guests of every age.", "Arrangements discussed with each family to match their traditions."].map((t) => (
              <p key={t} className="rounded-xl border-l-4 border-accent bg-card p-5 shadow-sm">{t}</p>
            ))}
            <Link to="/contact" className={btnPrimary}>Plan Your Celebration</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
