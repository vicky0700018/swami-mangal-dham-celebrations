import { useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { SmartImage } from "@/components/site";
import { uid } from "@/lib/store";
import { Field, Modal, confirmDialog, toast } from "./ui";

type Item = { id: string; image: string; title: string } & Record<string, string>;
export type FieldDef = { key: string; label: string; textarea?: boolean; options?: string[] };

export function CrudModule<I extends Item>({ name, items, fields, onSave, filterKey, filterOptions }: {
  name: string; items: I[]; fields: FieldDef[]; onSave: (items: I[]) => void; filterKey?: string; filterOptions?: string[];
}) {
  const [q, setQ] = useState(""); const [filter, setFilter] = useState("All");
  const [edit, setEdit] = useState<Record<string, string> | null>(null); const [view, setView] = useState<I | null>(null);
  const shown = items.filter((i) => i.title.toLowerCase().includes(q.toLowerCase()) && (filter === "All" || !filterKey || i[filterKey] === filter));
  const save = () => {
    if (!edit) return;
    if (!edit["title"]?.trim() || !edit["image"]?.trim()) return toast("Title and image URL are required.", "error");
    const exists = items.some((i) => i.id === edit["id"]);
    onSave(exists ? items.map((i) => (i.id === edit["id"] ? ({ ...i, ...edit } as I) : i)) : [...items, { ...edit, id: edit["id"] || uid() } as I]);
    toast(`${name} ${exists ? "updated" : "added"} successfully.`); setEdit(null);
  };
  const blank = () => Object.fromEntries(fields.map((f) => [f.key, f.options?.[0] ?? ""]));
  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><input placeholder={`Search ${name.toLowerCase()}s`} value={q} onChange={(e) => setQ(e.target.value)} className="w-full rounded-full border border-input bg-card py-2.5 pl-9 pr-4 text-sm" /></div>
        {filterOptions && <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-full border border-input bg-card px-4 py-2.5 text-sm"><option>All</option>{filterOptions.map((o) => <option key={o}>{o}</option>)}</select>}
        <button onClick={() => setEdit(blank())} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground"><Plus className="h-4 w-4" />Add {name}</button>
      </div>
      {shown.length === 0 ? <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">No {name.toLowerCase()}s found.</div> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((i) => (
            <div key={i.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <SmartImage src={i.image} alt={i.title} className="aspect-video" />
              <div className="p-4">
                <p className="truncate font-serif text-xl text-primary">{i.title}</p>
                {filterKey && <p className="text-xs text-accent">{i[filterKey]}</p>}
                <div className="mt-3 flex gap-2">
                  <button aria-label={`View ${i.title}`} onClick={() => setView(i)} className="rounded-full border border-border p-2 hover:bg-secondary"><Eye className="h-4 w-4" /></button>
                  <button aria-label={`Edit ${i.title}`} onClick={() => setEdit({ ...i })} className="rounded-full border border-border p-2 hover:bg-secondary"><Pencil className="h-4 w-4" /></button>
                  <button aria-label={`Delete ${i.title}`} onClick={async () => { if (await confirmDialog(`Delete "${i.title}"? This cannot be undone.`)) { onSave(items.filter((x) => x.id !== i.id)); toast(`${name} deleted.`); } }} className="rounded-full border border-border p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {edit && (
        <Modal title={items.some((i) => i.id === edit["id"]) ? `Edit ${name}` : `Add ${name}`} onClose={() => setEdit(null)}>
          <div className="space-y-4">
            {fields.map((f) => f.options ? (
              <label key={f.key} className="block text-sm font-medium">{f.label}<select className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" value={edit[f.key] ?? ""} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })}>{f.options.map((o) => <option key={o}>{o}</option>)}</select></label>
            ) : <Field key={f.key} label={f.label} textarea={f.textarea ?? false} value={edit[f.key] ?? ""} onChange={(v) => setEdit({ ...edit, [f.key]: v })} />)}
            {edit["image"] && <SmartImage src={edit["image"]} alt="Preview" className="aspect-video rounded-xl" />}
            <button onClick={save} className="w-full rounded-full bg-primary py-3 text-sm text-primary-foreground">Save {name}</button>
          </div>
        </Modal>
      )}
      {view && (
        <Modal title={view.title} onClose={() => setView(null)}>
          <SmartImage src={view.image} alt={view.title} className="aspect-video rounded-xl" />
          <dl className="mt-4 space-y-2 text-sm">{fields.filter((f) => f.key !== "image" && f.key !== "title").map((f) => <div key={f.key}><dt className="font-medium text-primary">{f.label}</dt><dd className="text-muted-foreground">{view[f.key]}</dd></div>)}</dl>
        </Modal>
      )}
    </div>
  );
}
