import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Menu, X, Phone, MapPin, Sparkles, CheckCircle2 } from "lucide-react";
import { useData, addEnquiry, EVENT_TYPES, FALLBACKS, waLink } from "@/lib/store";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.5 9.5 0 0 1-4.84-1.33l-.35-.2-3.6.94.96-3.5-.23-.36a9.46 9.46 0 0 1-1.45-5.05c0-5.24 4.27-9.5 9.52-9.5a9.46 9.46 0 0 1 9.5 9.51c0 5.24-4.27 9.5-9.5 9.5m8.1-17.6A11.4 11.4 0 0 0 12.05.5C5.73.5.6 5.63.6 11.94c0 2.02.53 3.99 1.53 5.72L.5 23.5l5.98-1.57a11.4 11.4 0 0 0 5.46 1.39h.01c6.31 0 11.45-5.13 11.45-11.44 0-3.06-1.19-5.93-3.35-8.09" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function SmartImage({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [cur, setCur] = useState(src);
  const [tries, setTries] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => { setCur(src); setTries(0); setLoaded(false); }, [src]);
  useEffect(() => { const el = img.current; if (el?.complete) { if (el.naturalWidth > 0) setLoaded(true); else el.dispatchEvent(new Event("error")); } }, [cur]);
  return (
    <div className={`${className.includes("absolute") ? "" : "relative "}overflow-hidden bg-secondary ${className}`}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-secondary" />}
      <img
        ref={img}
        src={cur} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => { if (tries < FALLBACKS.length) { setCur(FALLBACKS[tries]!); setTries(tries + 1); } }}
        className={`h-full w-full object-cover transition-all duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("shown"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export function Ornament({ light = false }: { light?: boolean }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${light ? "text-accent" : "text-accent"}`} aria-hidden="true">
      <span className="h-px w-12 bg-current opacity-60" />
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M12 2c1 3 3 5 6 6-3 1-5 3-6 6-1-3-3-5-6-6 3-1 5-3 6-6zm0 14c.6 1.8 1.8 3 3.6 3.6-1.8.6-3 1.8-3.6 3.6-.6-1.8-1.8-3-3.6-3.6 1.8-.6 3-1.8 3.6-3.6z" /></svg>
      <span className="h-px w-12 bg-current opacity-60" />
    </div>
  );
}

export function SectionTitle({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className={`text-4xl font-semibold leading-tight md:text-5xl ${light ? "text-primary-foreground" : "text-primary"}`}>{title}</h2>
      <div className="my-5"><Ornament light={light} /></div>
      {text && <p className={light ? "text-primary-foreground/80" : "text-muted-foreground"}>{text}</p>}
    </Reveal>
  );
}

export const btnPrimary = "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium tracking-wide text-primary-foreground shadow-elegant transition-all hover:-translate-y-0.5 hover:bg-primary/90";
export const btnGold = "inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-medium tracking-wide text-accent-foreground shadow-elegant transition-all hover:-translate-y-0.5 hover:brightness-105";
export const btnOutline = "inline-flex items-center justify-center gap-2 rounded-full border border-accent px-7 py-3 text-sm font-medium tracking-wide transition-all hover:-translate-y-0.5 hover:bg-accent/15";
export const inputCls = "w-full rounded-lg border border-input bg-card px-4 py-3 text-sm outline-hidden transition focus:border-accent focus:ring-3 focus:ring-accent/25";

const NAV = [
  { to: "/", label: "Home" }, { to: "/about", label: "About Us" }, { to: "/events", label: "Events & Celebrations" },
  { to: "/gallery", label: "Gallery" }, { to: "/facilities", label: "Facilities" }, { to: "/contact", label: "Contact Us" },
] as const;

function Logo({ light = false }: { light?: boolean }) {
  const { settings } = useData();
  return (
    <Link to="/" className="flex items-center gap-3">
      {settings.logoUrl ? <img src={settings.logoUrl} alt="" className="h-10 w-10 rounded-full object-cover" /> : (
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold font-serif text-lg font-bold text-primary">SM</span>
      )}
      <span className="leading-tight">
        <span className={`block whitespace-nowrap font-serif text-lg sm:text-xl font-semibold ${light ? "text-primary-foreground" : "text-primary"}`}>{settings.siteTitle}</span>
        <span className="block text-[10px] uppercase tracking-[0.3em] text-accent">Kolhapur · Celebrations</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 20); f(); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={`sticky top-0 z-40 border-b transition-all ${scrolled ? "border-border bg-background/95 shadow-sm backdrop-blur" : "border-transparent bg-background"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="rounded-full px-3 py-2 text-sm text-foreground/80 transition hover:text-primary" activeProps={{ className: "!text-primary font-medium bg-secondary" }}>{n.label}</Link>
          ))}
        </nav>
        <div className="hidden lg:block"><Link to="/contact" className={`${btnPrimary} !px-5 !py-2.5`}>Enquire Now</Link></div>
        <button className="rounded-full p-2 text-primary lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu /></button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setOpen(false)} />
          <div className="page-enter absolute right-0 top-0 flex h-full w-80 max-w-[85%] flex-col bg-royal p-6 text-primary-foreground">
            <div className="mb-8 flex items-center justify-between"><span className="font-serif text-2xl">Menu</span><button aria-label="Close menu" onClick={() => setOpen(false)}><X /></button></div>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }} className="border-b border-primary-foreground/10 py-4 font-serif text-xl" activeProps={{ className: "text-accent" }}>{n.label}</Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className={`mt-8 ${btnGold}`}>Plan Your Celebration</Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const { contact, settings, events } = useData();
  return (
    <footer className="bg-royal text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div><Logo light /><p className="mt-5 text-sm text-primary-foreground/75">{settings.footerText}</p></div>
        <div>
          <h4 className="mb-4 text-xl text-accent">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">{NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-accent">{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-4 text-xl text-accent">Events</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">{events.slice(0, 7).map((e) => <li key={e.id}><Link to="/events" className="hover:text-accent">{e.title}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-4 text-xl text-accent">Visit Us</h4>
          <p className="flex gap-2 text-sm text-primary-foreground/80"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{contact.address}</p>
          <a href={`tel:${contact.phone1}`} className="mt-3 flex items-center gap-2 text-sm hover:text-accent"><Phone className="h-4 w-4 text-accent" />{contact.phone1}</a>
          <a href={`tel:${contact.phone2}`} className="mt-2 flex items-center gap-2 text-sm hover:text-accent"><Phone className="h-4 w-4 text-accent" />{contact.phone2}</a>
          <div className="mt-4 flex gap-3 text-sm">
            {contact.instagram && <a href={contact.instagram} target="_blank" rel="noreferrer" className="hover:text-accent">Instagram</a>}
            {settings.facebook && <a href={settings.facebook} target="_blank" rel="noreferrer" className="hover:text-accent">Facebook</a>}
            {settings.youtube && <a href={settings.youtube} target="_blank" rel="noreferrer" className="hover:text-accent">YouTube</a>}
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-primary-foreground/70 md:flex-row">
          <p>© {new Date().getFullYear()} {settings.siteTitle}. All rights reserved.</p>
          <p>Designed and development by SOSynch Ai Tech</p>
          <Link to="/admin/login" className="hover:text-accent">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
}

export function FloatingButtons() {
  const { contact } = useData();
  const cls = "grid h-12 w-12 place-items-center rounded-full shadow-elegant ring-2 ring-background transition-all hover:-translate-y-1 hover:scale-105 md:h-14 md:w-14";
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-3 md:bottom-6 md:right-6">
      <a href={contact.instagram || "#"} onClick={(e) => { if (!contact.instagram) { e.preventDefault(); alert("Instagram profile coming soon. The admin can add it under Contact Information."); } }} target="_blank" rel="noreferrer" aria-label="Instagram" className={`${cls} bg-rose text-primary-foreground`}><InstagramIcon /></a>
      <a href={waLink(contact.whatsapp)} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={`${cls} bg-gold text-primary`}><WhatsAppIcon className="h-6 w-6" /></a>
      <a href={`tel:${contact.phone1}`} aria-label="Call" className={`${cls} bg-primary text-primary-foreground`}><Phone className="h-5 w-5" /></a>
    </div>
  );
}

export function PageBanner({ title, subtitle, image }: { title: string; subtitle: string; image: string }) {
  return (
    <section className="relative h-[46vh] min-h-[320px]">
      <SmartImage src={image} alt={title} eager className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/50 to-primary/20" />
      <div className="relative mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-primary-foreground page-enter">
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">Swami Mangal Dham</p>
        <h1 className="text-4xl font-semibold md:text-6xl">{title}</h1>
        <div className="my-4"><Ornament light /></div>
        <p className="max-w-2xl text-primary-foreground/85">{subtitle}</p>
      </div>
    </section>
  );
}

export function EnquiryForm({ initialEvent = "" }: { initialEvent?: string }) {
  const [f, setF] = useState({ name: "", phone: "", eventType: initialEvent, date: "", guests: "", message: "" });
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => { if (initialEvent) setF((p) => ({ ...p, eventType: initialEvent })); }, [initialEvent]);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  if (done) return (
    <div className="rounded-2xl border border-accent/40 bg-card p-10 text-center page-enter">
      <CheckCircle2 className="mx-auto h-14 w-14 text-accent" />
      <h3 className="mt-4 text-3xl text-primary">Thank you, {f.name.split(" ")[0]}!</h3>
      <p className="mt-2 text-muted-foreground">Your enquiry has been received. Our team will contact you shortly.</p>
      <button className={`mt-6 ${btnOutline}`} onClick={() => { setDone(false); setF({ name: "", phone: "", eventType: "", date: "", guests: "", message: "" }); }}>Send another enquiry</button>
    </div>
  );
  return (
    <form
      className="grid gap-4 rounded-2xl border border-border bg-card p-6 shadow-elegant md:grid-cols-2 md:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        if (!f.name.trim()) return setErr("Please enter your name.");
        if (!/^\d{10}$/.test(f.phone.replace(/\D/g, "").slice(-10)) || f.phone.replace(/\D/g, "").length < 10) return setErr("Please enter a valid 10-digit phone number.");
        if (!f.eventType) return setErr("Please select an event type.");
        setErr(""); addEnquiry(f); setDone(true);
      }}
    >
      <label className="text-sm">Customer Name<input className={`mt-1 ${inputCls}`} value={f.name} onChange={set("name")} placeholder="Your full name" /></label>
      <label className="text-sm">Phone Number<input className={`mt-1 ${inputCls}`} value={f.phone} onChange={set("phone")} inputMode="tel" placeholder="10-digit mobile number" /></label>
      <label className="text-sm">Event Type
        <select className={`mt-1 ${inputCls}`} value={f.eventType} onChange={set("eventType")}>
          <option value="">Select an event</option>{EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="text-sm">Preferred Event Date<input type="date" className={`mt-1 ${inputCls}`} value={f.date} onChange={set("date")} /></label>
      <label className="text-sm md:col-span-2">Number of Guests<input type="number" min="1" className={`mt-1 ${inputCls}`} value={f.guests} onChange={set("guests")} placeholder="Approximate guest count" /></label>
      <label className="text-sm md:col-span-2">Message<textarea rows={4} className={`mt-1 ${inputCls}`} value={f.message} onChange={set("message")} placeholder="Tell us about your celebration" /></label>
      {err && <p className="text-sm text-destructive md:col-span-2">{err}</p>}
      <button type="submit" className={`md:col-span-2 ${btnPrimary}`}><Sparkles className="h-4 w-4" />Send Enquiry</button>
    </form>
  );
}

export function MapBlock() {
  const { contact } = useData();
  return (
    <div className="overflow-hidden rounded-2xl border border-border shadow-elegant">
      <iframe title="Swami Mangal Dham location" className="h-80 w-full md:h-full md:min-h-[360px]" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`} />
    </div>
  );
}

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="page-enter">{children}</main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
