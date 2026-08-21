"use client";
import {useState} from "react"; import {supabase} from "@/lib/supabase";
export default function Login(){const[email,setEmail]=useState(""),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
async function go(e:React.FormEvent){e.preventDefault();setBusy(true);setMsg("");if(!supabase){setMsg("Supabase is not configured yet.");setBusy(false);return}const{error}=await supabase.auth.signInWithOtp({
  email,
  options: {
    emailRedirectTo: `${window.location.origin}/security-hub`,
  },
});setMsg(error?error.message:"Check your email for the secure sign-in link.");setBusy(false)}
return <main><section className="section narrow"><form className="form" onSubmit={go}><div className="eyebrow">ACCOUNT</div><h1>Sign in to your Security Hub.</h1><p>We use a passwordless email link. Do not send passwords or verification codes through this form.</p><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><button className="button primary" disabled={busy}>{busy?"Sending…":"Email me a secure sign-in link"}</button>{msg&&<p>{msg}</p>}</form></section></main>}
