"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/browser-client";

export default function SecurityHubMfaCard() {
  const [enabled, setEnabled] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    async function load() {
      const { data } = await supabase.auth.mfa.listFactors();
      setEnabled((data?.totp ?? []).some((factor) => factor.status === "verified"));
      setLoaded(true);
    }
    void load();
  }, []);

  if (!loaded) return null;
  return <section className="section narrow" style={{ paddingTop: "0.25rem", paddingBottom: "0.5rem" }}>
    <div className="card" style={{ borderTop: "4px solid var(--user-accent,#0b4f71)" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:"1rem", flexWrap:"wrap" }}>
        <div style={{ display:"flex", gap:".7rem", alignItems:"center" }}><ShieldCheck size={21} color="var(--user-accent,#0b4f71)"/><div><div className="eyebrow">AUTHENTICATION</div><h2 style={{margin:0}}>Multi-factor authentication</h2></div></div>
        <span style={{fontWeight:800,color:enabled?"#17623c":"#8a5b00"}}>{enabled?"Enabled":"Not enabled"}</span>
      </div>
      <p>{enabled ? "Manage your authenticator factor." : "Add an authenticator app to strengthen your account."}</p>
      <Link className="button primary" href="/security-hub/settings/mfa">{enabled ? "Manage MFA" : "Set up MFA"}</Link>
    </div>
  </section>;
}
