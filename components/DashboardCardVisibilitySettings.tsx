"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, LayoutDashboard } from "lucide-react";
import { createClient } from "@/lib/browser-client";

const cards = [
  ["secure-accounts", "Secure Your Accounts"],
  ["knowledge", "Knowledge"],
  ["assessment", "Security Health Check"],
  ["analyzer", "Analyze a Suspicious Message"],
  ["simulations", "Practice Security Simulations"],
  ["emergency", "Security Emergency"],
  ["assistant", "Verify Security Assistant"],
  ["consultancy", "Get Human Assistance"],
  ["settings", "Settings"],
] as const;

export default function DashboardCardVisibilitySettings() {
  const [visibility, setVisibility] = useState<Record<string, boolean>>({});
  const [userId, setUserId] = useState("");
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    async function load() {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) return;
      const { data } = await supabase.from("profiles").select("preferences").eq("id", auth.user.id).maybeSingle();
      const stored = (data?.preferences as Record<string, unknown> | null)?.card_visibility;
      setUserId(auth.user.id);
      setVisibility(stored && typeof stored === "object" ? stored as Record<string, boolean> : {});
      setLoaded(true);
    }
    void load();
  }, []);

  async function save(next: Record<string, boolean>) {
    if (!userId) return;
    setSaving(true);
    const supabase = createClient();
    const { data } = await supabase.from("profiles").select("preferences").eq("id", userId).maybeSingle();
    const preferences = (data?.preferences as Record<string, unknown> | null) ?? {};
    await supabase.from("profiles").update({ preferences: { ...preferences, card_visibility: next } }).eq("id", userId);
    setSaving(false);
  }

  if (!loaded) return null;

  return (
    <section className="section narrow" style={{ paddingTop: "0.25rem", paddingBottom: "0.5rem" }}>
      <div className="card dashboard-visibility-card">
        <div className="settings-title"><LayoutDashboard size={21}/><div><div className="eyebrow">DASHBOARD</div><h2>Card visibility</h2></div></div>
        <p>Choose which Security Hub tool cards appear on your dashboard. Hidden cards remain available from the Explore menu.</p>
        <div className="visibility-grid">
          {cards.map(([id, label]) => {
            const visible = visibility[id] !== false;
            return <button key={id} className="visibility-item" onClick={() => { const next = { ...visibility, [id]: !visible }; setVisibility(next); void save(next); }} disabled={saving} aria-pressed={visible}>
              {visible ? <Eye size={18}/> : <EyeOff size={18}/>}<span>{label}</span><strong>{visible ? "Visible" : "Hidden"}</strong>
            </button>;
          })}
        </div>
      </div>
      <style>{`.dashboard-visibility-card{border-top:4px solid var(--user-accent,#0b4f71)}.visibility-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.55rem;margin-top:.9rem}.visibility-item{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:.6rem;text-align:left;border:1px solid #d5e0e5;background:#f8fbfc;border-radius:.6rem;padding:.7rem .75rem;color:inherit}.visibility-item:hover{border-color:var(--user-accent,#0b4f71)}.visibility-item strong{font-size:.75rem;color:var(--user-accent,#0b4f71)}@media(max-width:700px){.visibility-grid{grid-template-columns:1fr}}`}</style>
    </section>
  );
}
