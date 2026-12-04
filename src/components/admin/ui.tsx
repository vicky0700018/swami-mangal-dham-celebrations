import { useState, useSyncExternalStore, type ReactNode } from "react";
import { X } from "lucide-react";

type T = { id: number; msg: string; kind: "success" | "error" };
let toasts: T[] = []; const ls = new Set<() => void>();
const emit = () => ls.forEach((l) => l());
export function toast(msg: string, kind: T["kind"] = "success") {
  const id = Date.now() + Math.random(); toasts = [...toasts, { id, msg, kind }]; emit();
  setTimeout(() => { toasts = toasts.filter((t) => t.id !== id); emit(); }, 3000);
}
const empty: T[] = [];
export function Toasts() {
  const list = useSyncExternalStore((l) => { ls.add(l); return () => ls.delete(l); }, () => toasts, () => empty);
  return (
    <div className="fixed right-4 top-4 z-[80] space-y-2">
      {list.map((t) => <div key={t.id} role="status" className={`page-enter rounded-xl px-5 py-3 text-sm shadow-elegant ${t.kind === "success" ? "bg-primary text-primary-foreground" : "bg-destructive text-destructive-foreground"}`}>{t.msg}</div>)}
    </div>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-foreground/50 p-4" onClick={onClose}>
      <div role="dialog" aria-label={title} className="page-enter max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-card p-6 shadow-elegant" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between"><h3 className="text-2xl text-primary">{title}</h3><button aria-label="Close" onClick={onClose}><X /></button></div>
        {children}
      </div>
    </div>
  );
}

let confirmState: { msg: string; resolve: (v: boolean) => void } | null = null; const cls = new Set<() => void>();
export function confirmDialog(msg: string) { return new Promise<boolean>((resolve) => { confirmState = { msg, resolve }; cls.forEach((l) => l()); }); }
export function ConfirmHost() {
  const s = useSyncExternalStore((l) => { cls.add(l); return () => cls.delete(l); }, () => confirmState, () => null);
  if (!s) return null;
  const done = (v: boolean) => { s.resolve(v); confirmState = null; cls.forEach((l) => l()); };
  return (
    <Modal title="Please confirm" onClose={() => done(false)}>
      <p className="text-muted-foreground">{s.msg}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button className="rounded-full border border-border px-5 py-2 text-sm" onClick={() => done(false)}>Cancel</button>
        <button className="rounded-full bg-destructive px-5 py-2 text-sm text-destructive-foreground" onClick={() => done(true)}>Yes, continue</button>
      </div>
    </Modal>
  );
}

export function Field({ label, value, onChange, textarea = false, type = "text" }: { label: string; value: string; onChange: (v: string) => void; textarea?: boolean; type?: string }) {
  const c = "mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-hidden focus:border-accent focus:ring-3 focus:ring-accent/25";
  return <label className="block text-sm font-medium">{label}{textarea ? <textarea rows={4} className={c} value={value} onChange={(e) => onChange(e.target.value)} /> : <input type={type} className={c} value={value} onChange={(e) => onChange(e.target.value)} />}</label>;
}

export function useForm<V extends Record<string, string>>(init: V) { const [v, setV] = useState(init); return { v, setV, set: (k: keyof V) => (x: string) => setV({ ...v, [k]: x }) }; }
