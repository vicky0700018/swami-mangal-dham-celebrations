import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useData, GALLERY_CATEGORIES } from "@/lib/store";
import { PageBanner, SmartImage } from "@/components/site";

const head = (title: string, description: string) => () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] });

export const Route = createFileRoute("/gallery")({
  head: head("Gallery | Swami Mangal Dham", "Photographs of weddings, engagements, haldi, birthdays, cultural events and venue decoration."),
  component: Gallery,
});

function Gallery() {
  const { gallery } = useData();
  const [cat, setCat] = useState("All");
  const [idx, setIdx] = useState<number | null>(null);
  const cats = ["All", ...Array.from(new Set([...GALLERY_CATEGORIES, ...gallery.map((g) => g.category)]))];
  const items = useMemo(() => (cat === "All" ? gallery : gallery.filter((g) => g.category === cat)), [cat, gallery]);
  const cur = idx === null ? null : items[idx];
  const step = (d: number) => setIdx((i) => (i === null ? i : (i + d + items.length) % items.length));
  useEffect(() => {
    if (idx === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setIdx(null); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  });
  return (
    <>
      <PageBanner title="Gallery" subtitle="Moments of joy, colour and tradition." image="/images/hero-mandap.jpg" />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-5 py-2 text-sm transition ${cat === c ? "border-primary bg-primary text-primary-foreground shadow-elegant" : "border-border bg-card hover:border-accent"}`}>{c}</button>
          ))}
        </div>
        {items.length === 0 ? <p className="py-20 text-center text-muted-foreground">No photos in this category yet.</p> : (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {items.map((g, i) => (
              <button key={g.id} onClick={() => setIdx(i)} className="group relative mb-4 block w-full overflow-hidden rounded-2xl text-left page-enter">
                <SmartImage src={g.image} alt={g.title} className={`${i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"} transition-transform duration-700 group-hover:scale-110`} />
                <div className="absolute inset-0 flex items-end justify-between bg-linear-to-t from-primary/85 via-transparent p-5 opacity-0 transition group-hover:opacity-100">
                  <div><p className="text-xs uppercase tracking-widest text-accent">{g.category}</p><p className="font-serif text-2xl text-primary-foreground">{g.title}</p></div>
                  <ZoomIn className="text-primary-foreground" />
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
      {cur && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 p-4" role="dialog" aria-label="Image viewer" onClick={() => setIdx(null)}>
          <button aria-label="Close" className="absolute right-4 top-4 rounded-full bg-background/15 p-3 text-background hover:bg-background/30" onClick={() => setIdx(null)}><X /></button>
          <button aria-label="Previous image" className="absolute left-2 rounded-full bg-background/15 p-3 text-background hover:bg-background/30 md:left-6" onClick={(e) => { e.stopPropagation(); step(-1); }}><ChevronLeft /></button>
          <figure className="max-h-full max-w-5xl page-enter" onClick={(e) => e.stopPropagation()}>
            <img src={cur.image} alt={cur.title} className="max-h-[80vh] w-auto rounded-xl object-contain" />
            <figcaption className="mt-3 text-center text-background"><span className="font-serif text-2xl">{cur.title}</span> · <span className="text-sm opacity-70">{(idx ?? 0) + 1} / {items.length}</span></figcaption>
          </figure>
          <button aria-label="Next image" className="absolute right-2 rounded-full bg-background/15 p-3 text-background hover:bg-background/30 md:right-6" onClick={(e) => { e.stopPropagation(); step(1); }}><ChevronRight /></button>
        </div>
      )}
    </>
  );
}
