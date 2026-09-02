"use client";

import { useEffect, useState } from "react";
import { Activity, CheckCircle2, KeyRound, LogIn, ShieldAlert, UserRound } from "lucide-react";
import { createClient } from "@/lib/browser-client";

type ActivityRow = {
  id: string;
  event_type: string;
  created_at: string;
  metadata: Record<string, unknown> | null;
};

const icons: Record<string, typeof Activity> = {
  login: LogIn,
  mfa_enabled: ShieldAlert,
  mfa_disabled: ShieldAlert,
  password_changed: KeyRound,
  profile_updated: UserRound,
};

function titleFor(type: string) {
  return type.split("_").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export default function SecurityActivityTimeline() {
  const [items, setItems] = useState<ActivityRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    async function load() {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) return;
      const { data, error: queryError } = await supabase
        .from("security_activity")
        .select("id,event_type,created_at,metadata")
        .eq("user_id", auth.user.id)
        .order("created_at", { ascending: false })
        .limit(20);
      if (queryError) setError(queryError.message);
      else setItems((data ?? []) as ActivityRow[]);
      setLoading(false);
    }
    void load();
  }, []);

  return (
    <section className="section narrow" style={{ paddingTop: "0.25rem", paddingBottom: "0.75rem" }}>
      <div className="card">
        <div style={{ display: "flex", gap: ".7rem", alignItems: "center" }}>
          <Activity size={21} color="var(--user-accent,#0b4f71)" />
          <div><div className="eyebrow">SECURITY HISTORY</div><h2 style={{ margin: 0 }}>Recent security activity</h2></div>
        </div>
        {loading ? <p>Loading security activity…</p> : error ? <p className="settings-note">We could not load the activity history right now.</p> : items.length === 0 ? (
          <div className="result" style={{ marginTop: "1rem" }}><CheckCircle2 size={18} /> No recorded security events yet.</div>
        ) : (
          <div style={{ display: "grid", gap: ".7rem", marginTop: "1rem" }}>
            {items.map((item) => {
              const Icon = icons[item.event_type] ?? Activity;
              return <div key={item.id} className="settings-row" style={{ alignItems: "center" }}><Icon size={18} /><div><strong>{titleFor(item.event_type)}</strong><p>{formatDate(item.created_at)}</p></div></div>;
            })}
          </div>
        )}
      </div>
    </section>
  );
}
