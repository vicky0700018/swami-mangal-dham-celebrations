import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { LayoutDashboard, FileText, CalendarHeart, Images, Building2, Inbox, Phone, Settings, LogOut, Menu, X, RotateCcw, Trash2, Eye, ExternalLink, Search } from "lucide-react";
import { useData, setData, resetData, isLoggedIn, logout, EVENT_TYPES, GALLERY_CATEGORIES, type Enquiry, type EnquiryStatus, type Content, type Contact, type Settings as S } from "@/lib/store";
import { CrudModule } from "@/components/admin/crud";
import { Toasts, ConfirmHost, Modal, Field, confirmDialog, toast } from "@/components/admin/ui";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({ meta: [{ title: "Admin Dashboard | Swami Mangal Dham" }, { name: "robots", content: "noindex" }] }),
  component: Dashboard,
});

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard }, { id: "content", label: "Website Content", icon: FileText },
  { id: "events", label: "Events", icon: CalendarHeart }, { id: "gallery", label: "Gallery", icon: Images },
  { id: "facilities", label: "Facilities", icon: Building2 }, { id: "enquiries", label: "Enquiries", icon: Inbox },
  { id: "contact", label: "Contact Info", icon: Phone }, { id: "settings", label: "Settings", icon: Settings },
] as const;
type Tab = (typeof TABS)[number]["id"];
const STATUSES: EnquiryStatus[] = ["New", "Contacted", "Confirmed", "Closed"];
const statusCls: Record<EnquiryStatus, string> = { New: "bg-accent/25 text-accent-foreground", Contacted: "bg-secondary text-foreground", Confirmed: "bg-primary text-primary-foreground", Closed: "bg-muted text-muted-foreground" };

function Dashboard() {
  const nav = useNavigate();
  const [ok, setOk] = useState(false);
  const [tab, setTab] = useState<Tab>("overview");
  const [side, setSide] = useState(false);
  useEffect(() => { if (!isLoggedIn()) void nav({ to: "/admin/login" }); else setOk(true); }, [nav]);
  if (!ok) return <div className="grid min-h-screen place-items-center text-muted-foreground">Checking session…</div>;
  const go = (t: Tab) => { setTab(t); setSide(false); };
  return (
    <div className="min-h-screen bg-secondary lg:pl-64">
      <Toasts /><ConfirmHost />
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-sidebar text-sidebar-foreground transition-transform lg:translate-x-0 ${side ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-sidebar-border p-5"><div><p className="font-serif text-2xl">Swami Mangal Dham</p><p className="text-xs text-sidebar-primary">Admin Panel</p></div><button className="lg:hidden" aria-label="Close sidebar" onClick={() => setSide(false)}><X /></button></div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {TABS.map((t) => <button key={t.id} onClick={() => go(t.id)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${tab === t.id ? "bg-sidebar-primary text-sidebar-primary-foreground" : "hover:bg-sidebar-accent"}`}><t.icon className="h-4 w-4" />{t.label}</button>)}
        </nav>
        <div className="space-y-1 border-t border-sidebar-border p-3">
          <Link to="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-sidebar-accent"><ExternalLink className="h-4 w-4" />View Website</Link>
          <button onClick={async () => { if (await confirmDialog("Reset all website content, events, gallery, facilities, enquiries and settings to the default demo data?")) { resetData(); toast("Demo data restored."); } }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-sidebar-accent"><RotateCcw className="h-4 w-4" />Reset Demo Data</button>
          <button onClick={() => { logout(); void nav({ to: "/admin/login" }); }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-sidebar-accent"><LogOut className="h-4 w-4" />Logout</button>
        </div>
      </aside>
      {side && <div className="fixed inset-0 z-40 bg-foreground/40 lg:hidden" onClick={() => setSide(false)} />}
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-background/95 px-4 py-4 backdrop-blur md:px-8">
        <button className="lg:hidden" aria-label="Open sidebar" onClick={() => setSide(true)}><Menu /></button>
        <h1 className="text-3xl text-primary">{TABS.find((t) => t.id === tab)?.label}</h1>
      </header>
      <main className="p-4 md:p-8 page-enter" key={tab}>
        {tab === "overview" && <Overview go={go} />}
        {tab === "content" && <ContentPanel />}
        {tab === "events" && <EventsPanel />}
        {tab === "gallery" && <GalleryPanel />}
        {tab === "facilities" && <FacilitiesPanel />}
        {tab === "enquiries" && <EnquiriesPanel />}
        {tab === "contact" && <ContactPanel />}
        {tab === "settings" && <SettingsPanel />}
      </main>
    </div>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) { return <div className={`rounded-2xl border border-border bg-card p-6 shadow-sm ${className}`}>{children}</div>; }

function Overview({ go }: { go: (t: Tab) => void }) {
  const d = useData();
  const stats = [
    { label: "Total Enquiries", v: d.enquiries.length, t: "enquiries" as Tab }, { label: "New Enquiries", v: d.enquiries.filter((e) => e.status === "New").length, t: "enquiries" as Tab },
    { label: "Events", v: d.events.length, t: "events" as Tab }, { label: "Gallery Photos", v: d.gallery.length, t: "gallery" as Tab },
  ];
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => <button key={s.label} onClick={() => go(s.t)} className="rounded-2xl bg-royal p-6 text-left text-primary-foreground shadow-elegant transition hover:-translate-y-1"><p className="text-sm text-primary-foreground/70">{s.label}</p><p className="mt-2 font-serif text-5xl text-accent">{s.v}</p></button>)}
      </div>
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card>
          <h2 className="mb-4 text-2xl text-primary">Recent Enquiries</h2>
          {d.enquiries.length === 0 ? <p className="text-muted-foreground">No enquiries yet.</p> : (
            <ul className="divide-y divide-border">{d.enquiries.slice(0, 5).map((e) => <li key={e.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3"><div className="min-w-0"><p className="truncate font-medium">{e.name}</p><p className="truncate text-xs text-muted-foreground">{e.eventType} · {e.date || "Date TBD"}</p></div><span className={`self-center rounded-full px-3 py-1 text-xs ${statusCls[e.status]}`}>{e.status}</span></li>)}</ul>
          )}
        </Card>
        <Card>
          <h2 className="mb-4 text-2xl text-primary">Quick Actions</h2>
          <div className="grid gap-2">
            {([["Add Event", "events"], ["Add Gallery Photo", "gallery"], ["Edit Homepage", "content"], ["Update Contact Info", "contact"], ["Website Settings", "settings"]] as const).map(([l, t]) => <button key={l} onClick={() => go(t)} className="rounded-xl border border-border px-4 py-3 text-left text-sm transition hover:border-accent hover:bg-secondary">{l}</button>)}
          </div>
        </Card>
      </div>
    </div>
  );
}

function SaveBar({ onSave }: { onSave: () => void }) { return <button onClick={onSave} className="rounded-full bg-primary px-8 py-3 text-sm text-primary-foreground shadow-elegant">Save Changes</button>; }

function ContentPanel() {
  const d = useData(); const [c, setC] = useState<Content>(d.content);
  const set = (k: keyof Omit<Content, "highlights">) => (v: string) => setC({ ...c, [k]: v });
  return (
    <div className="space-y-6">
      <Card className="space-y-4"><h2 className="text-2xl text-primary">Homepage</h2>
        <Field label="Hero heading" value={c.heroTitle} onChange={set("heroTitle")} /><Field label="Hero description" textarea value={c.heroSubtitle} onChange={set("heroSubtitle")} />
        <Field label="Welcome heading" value={c.welcomeTitle} onChange={set("welcomeTitle")} /><Field label="Welcome text" textarea value={c.welcomeText} onChange={set("welcomeText")} /></Card>
      <Card className="space-y-4"><h2 className="text-2xl text-primary">About Us</h2>
        <Field label="Introduction" textarea value={c.aboutIntro} onChange={set("aboutIntro")} /><Field label="Our Vision" textarea value={c.aboutVision} onChange={set("aboutVision")} />
        <Field label="Our Commitment" textarea value={c.aboutCommitment} onChange={set("aboutCommitment")} /><Field label="Celebrations & Experiences" textarea value={c.aboutExperiences} onChange={set("aboutExperiences")} /></Card>
      <Card className="space-y-4"><h2 className="text-2xl text-primary">Venue Highlights</h2>
        {c.highlights.map((h, i) => <div key={h.id} className="grid gap-3 rounded-xl bg-secondary p-4 md:grid-cols-2">
          <Field label={`Highlight ${i + 1} title`} value={h.title} onChange={(v) => setC({ ...c, highlights: c.highlights.map((x) => x.id === h.id ? { ...x, title: v } : x) })} />
          <Field label="Text" value={h.text} onChange={(v) => setC({ ...c, highlights: c.highlights.map((x) => x.id === h.id ? { ...x, text: v } : x) })} /></div>)}</Card>
      <Card className="space-y-4"><h2 className="text-2xl text-primary">Enquiry CTA</h2>
        <Field label="CTA heading" value={c.ctaTitle} onChange={set("ctaTitle")} /><Field label="CTA text" textarea value={c.ctaText} onChange={set("ctaText")} /></Card>
      <SaveBar onSave={() => { setData((x) => ({ ...x, content: c })); toast("Website content saved."); }} />
    </div>
  );
}

function EventsPanel() {
  const d = useData();
  return <CrudModule name="Event" items={d.events} onSave={(events) => setData((x) => ({ ...x, events }))} fields={[{ key: "title", label: "Title" }, { key: "subtitle", label: "Traditional name / subtitle" }, { key: "image", label: "Image URL" }, { key: "short", label: "Short description" }, { key: "description", label: "Full description", textarea: true }]} />;
}
function GalleryPanel() {
  const d = useData();
  return <CrudModule name="Photo" items={d.gallery} filterKey="category" filterOptions={GALLERY_CATEGORIES} onSave={(gallery) => setData((x) => ({ ...x, gallery }))} fields={[{ key: "title", label: "Title" }, { key: "category", label: "Category", options: GALLERY_CATEGORIES }, { key: "image", label: "Image URL" }]} />;
}
function FacilitiesPanel() {
  const d = useData();
  return <CrudModule name="Facility" items={d.facilities} onSave={(facilities) => setData((x) => ({ ...x, facilities }))} fields={[{ key: "title", label: "Title" }, { key: "image", label: "Image URL" }, { key: "description", label: "Description", textarea: true }]} />;
}

function EnquiriesPanel() {
  const { enquiries } = useData(); const [q, setQ] = useState(""); const [st, setSt] = useState("All"); const [view, setView] = useState<Enquiry | null>(null);
  const shown = enquiries.filter((e) => (st === "All" || e.status === st) && `${e.name} ${e.phone} ${e.eventType}`.toLowerCase().includes(q.toLowerCase()));
  const update = (id: string, status: EnquiryStatus) => { setData((x) => ({ ...x, enquiries: x.enquiries.map((e) => (e.id === id ? { ...e, status } : e)) })); toast(`Status updated to ${status}.`); };
  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><input placeholder="Search by name, phone or event" value={q} onChange={(e) => setQ(e.target.value)} className="w-full rounded-full border border-input bg-card py-2.5 pl-9 pr-4 text-sm" /></div>
        <select aria-label="Filter by status" value={st} onChange={(e) => setSt(e.target.value)} className="rounded-full border border-input bg-card px-4 py-2.5 text-sm"><option>All</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      {shown.length === 0 ? <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">No enquiries found.</div> : (
        <div className="space-y-3">{shown.map((e) => (
          <Card key={e.id} className="!p-4">
            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div className="min-w-0"><p className="font-medium">{e.name} <span className="text-sm text-muted-foreground">· {e.phone}</span></p><p className="text-sm text-muted-foreground">{e.eventType} · {e.date || "Date TBD"} · {e.guests || "–"} guests</p></div>
              <div className="flex flex-wrap items-center gap-2">
                <select aria-label={`Status for ${e.name}`} value={e.status} onChange={(x) => update(e.id, x.target.value as EnquiryStatus)} className={`rounded-full px-3 py-1.5 text-xs ${statusCls[e.status]}`}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
                <button aria-label={`View enquiry from ${e.name}`} onClick={() => setView(e)} className="rounded-full border border-border p-2 hover:bg-secondary"><Eye className="h-4 w-4" /></button>
                <button aria-label={`Delete enquiry from ${e.name}`} onClick={async () => { if (await confirmDialog(`Delete the enquiry from ${e.name}?`)) { setData((x) => ({ ...x, enquiries: x.enquiries.filter((y) => y.id !== e.id) })); toast("Enquiry deleted."); } }} className="rounded-full border border-border p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </Card>
        ))}</div>
      )}
      {view && <Modal title={`Enquiry from ${view.name}`} onClose={() => setView(null)}>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          {([["Phone", view.phone], ["Event", view.eventType], ["Date", view.date || "Not specified"], ["Guests", view.guests || "Not specified"], ["Status", view.status], ["Received", new Date(view.createdAt).toLocaleString()], ["Message", view.message || "—"]] as const).map(([k, v]) => <Fragment key={k}><dt className="font-medium text-primary">{k}</dt><dd className="text-muted-foreground">{v}</dd></Fragment>)}
        </dl>
        <a href={`tel:${view.phone}`} className="mt-5 inline-flex rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground">Call customer</a>
      </Modal>}
      <p className="mt-4 text-xs text-muted-foreground">Event types: {EVENT_TYPES.length} options available on the enquiry form.</p>
    </div>
  );
}

function ContactPanel() {
  const d = useData(); const [c, setC] = useState<Contact>(d.contact); const set = (k: keyof Contact) => (v: string) => setC({ ...c, [k]: v });
  return <Card className="max-w-2xl space-y-4">
    <Field label="Phone number 1" value={c.phone1} onChange={set("phone1")} /><Field label="Phone number 2" value={c.phone2} onChange={set("phone2")} />
    <Field label="WhatsApp number (with country code, e.g. 917498422234)" value={c.whatsapp} onChange={set("whatsapp")} /><Field label="Address" textarea value={c.address} onChange={set("address")} />
    <Field label="Instagram profile URL" value={c.instagram} onChange={set("instagram")} /><Field label="Map location (search text or place name)" value={c.mapQuery} onChange={set("mapQuery")} />
    <SaveBar onSave={() => { if (!/^\d{10,13}$/.test(c.whatsapp)) return toast("WhatsApp number should be digits only, with country code.", "error"); setData((x) => ({ ...x, contact: c })); toast("Contact information saved."); }} />
  </Card>;
}

function SettingsPanel() {
  const d = useData(); const [s, setS] = useState<S>(d.settings); const set = (k: keyof S) => (v: string) => setS({ ...s, [k]: v });
  return <Card className="max-w-2xl space-y-4">
    <Field label="Website title" value={s.siteTitle} onChange={set("siteTitle")} /><Field label="Logo image URL (leave empty for monogram)" value={s.logoUrl} onChange={set("logoUrl")} />
    <Field label="Hero banner image URL" value={s.heroImage} onChange={set("heroImage")} /><Field label="Footer description" textarea value={s.footerText} onChange={set("footerText")} />
    <Field label="Facebook URL" value={s.facebook} onChange={set("facebook")} /><Field label="YouTube URL" value={s.youtube} onChange={set("youtube")} />
    <SaveBar onSave={() => { if (!s.siteTitle.trim()) return toast("Website title is required.", "error"); setData((x) => ({ ...x, settings: s })); toast("Settings saved."); }} />
  </Card>;
}
