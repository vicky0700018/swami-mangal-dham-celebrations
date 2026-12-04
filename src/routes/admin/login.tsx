import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Eye, EyeOff, Lock, Wand2 } from "lucide-react";
import { ADMIN, login, isLoggedIn } from "@/lib/store";
import { inputCls, btnPrimary, btnOutline } from "@/components/site";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login | Swami Mangal Dham" }, { name: "robots", content: "noindex" }] }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [show, setShow] = useState(false); const [err, setErr] = useState("");
  useEffect(() => { if (isLoggedIn()) void nav({ to: "/admin/dashboard" }); }, [nav]);
  return (
    <div className="grid min-h-screen bg-royal lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <img src="/images/hero-mandap.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/40 to-transparent" />
        <div className="absolute bottom-12 left-12 text-primary-foreground"><h1 className="text-5xl">Swami Mangal Dham</h1><p className="mt-2 text-accent">Venue Administration</p></div>
      </div>
      <div className="flex items-center justify-center p-6">
        <form className="w-full max-w-md rounded-3xl bg-card p-8 shadow-elegant page-enter" onSubmit={(e) => { e.preventDefault(); if (login(u, p)) void nav({ to: "/admin/dashboard" }); else setErr("Invalid username or password."); }}>
          <span className="grid h-14 w-14 place-items-center rounded-full bg-gold text-primary"><Lock /></span>
          <h2 className="mt-5 text-4xl text-primary">Admin Login</h2>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to manage website content.</p>
          <label className="mt-6 block text-sm">Username<input className={`mt-1 ${inputCls}`} value={u} onChange={(e) => setU(e.target.value)} autoComplete="username" /></label>
          <label className="mt-4 block text-sm">Password
            <div className="relative mt-1"><input type={show ? "text" : "password"} className={`${inputCls} pr-12`} value={p} onChange={(e) => setP(e.target.value)} autoComplete="current-password" />
              <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button></div>
          </label>
          {err && <p className="mt-3 text-sm text-destructive">{err}</p>}
          <button type="submit" className={`mt-6 w-full ${btnPrimary}`}>Login</button>
          <div className="mt-6 rounded-xl border border-dashed border-accent bg-secondary p-4 text-sm">
            <p className="font-medium text-primary">Demo credentials</p>
            <p className="mt-1 break-all text-muted-foreground">Username: {ADMIN.user}<br />Password: {ADMIN.pass}</p>
            <button type="button" onClick={() => { setU(ADMIN.user); setP(ADMIN.pass); setErr(""); }} className={`mt-3 w-full ${btnOutline} !py-2`}><Wand2 className="h-4 w-4" />Auto-Fill Demo Credentials</button>
            <p className="mt-3 text-xs text-muted-foreground">Demonstration login only — not production security.</p>
          </div>
          <Link to="/" className="mt-5 block text-center text-sm text-primary hover:underline">← Back to website</Link>
        </form>
      </div>
    </div>
  );
}
