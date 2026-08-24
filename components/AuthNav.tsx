"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/browser-client";

export default function AuthNav() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setEmail(user?.email ?? null);
    }

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function signOut() {
    setBusy(true);

    const supabase = createClient();

    await supabase.auth.signOut();

    setEmail(null);
    setBusy(false);

    router.push("/");
    router.refresh();
  }

  if (!email) {
    return (
      <Link className="auth-nav-signin" href="/login">
        Sign in
      </Link>
    );
  }

  return (
    <div className="auth-nav">
      <Link href="/security-hub" className="auth-nav-hub">
        Security Hub
      </Link>

      <span className="auth-nav-email" title={email}>
        {email}
      </span>

      <button
        type="button"
        className="auth-nav-signout"
        onClick={signOut}
        disabled={busy}
      >
        {busy ? "Signing out…" : "Sign out"}
      </button>
    </div>
  );
}