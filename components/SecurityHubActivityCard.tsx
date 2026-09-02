"use client";

import { useEffect, useState } from "react";
import { Activity, MailCheck, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/browser-client";

function format(value: string | null | undefined) {
  return value ? new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)) : "Not available";
}

export default function SecurityHubActivityCard() {
  const [loaded, setLoaded] = useState(false);
  const [created, setCreated] = useState<string>();
  const [lastSignIn, setLastSignIn] = useState<string>();
  const [emailConfirmed, setEmailConfirmed] = useState(false);
  const [aal, setAal] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    async function load() {
      const [{ data: auth }, { data: assurance }] = await Promise.all([supabase.auth.getUser(), supabase.auth.mfa.getAuthenticatorAssuranceLevel()]);
      if (!auth.user) return;
      setCreated(auth.user.created_at); setLastSignIn(auth.user.last_sign_in_at); setEmailConfirmed(Boolean(auth.user.email_confirmed_at)); setAal(assurance?.currentLevel ?? null); setLoaded(true);
    }
    void load();
  }, []);

  if (!loaded) return null;
  return <section className="section narrow" style={{ paddingTop:"0.25rem", paddingBottom:"0.5rem" }}><div className="card"><div style={{display:"flex",gap:".7rem",alignItems:"center"}}><Activity size={21} color="var(--user-accent,#0b4f71)"/><div><div className="eyebrow">SECURITY ACTIVITY</div><h2 style={{margin:0}}>Account activity</h2></div></div><div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:".75rem",marginTop:"1rem"}}><div><small>Account created</small><strong style={{display:"block"}}>{format(created)}</strong></div><div><small>Last sign-in</small><strong style={{display:"block"}}>{format(lastSignIn)}</strong></div><div><small>Email verification</small><strong style={{display:"flex",gap:".35rem",alignItems:"center"}}><MailCheck size={16}/>{emailConfirmed?"Verified":"Not verified"}</strong></div><div><small>Current assurance</small><strong style={{display:"flex",gap:".35rem",alignItems:"center"}}><ShieldCheck size={16}/>{aal === "aal2" ? "AAL2 · MFA verified" : "AAL1 · Standard sign-in"}</strong></div></div></div><style>{`@media(max-width:700px){.card>div[style*="grid-template-columns"]{grid-template-columns:1fr!important}}`}</style></section>;
}
