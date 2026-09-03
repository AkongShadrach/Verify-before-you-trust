"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/browser-client";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function check() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.replace(`/login?next=${encodeURIComponent(pathname || "/admin")}`);
        return;
      }

      const { data: isRoot } = await supabase.rpc("is_root_admin_identity");
      if (isRoot === true && pathname !== "/admin/mfa") {
        const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
        if (aal?.currentLevel !== "aal2") {
          router.replace(`/admin/mfa?next=${encodeURIComponent(pathname || "/admin")}`);
          return;
        }
      }

      if (active) setReady(true);
    }

    void check();
    return () => { active = false; };
  }, [pathname, router, supabase]);

  if (!ready && pathname !== "/admin/mfa") {
    return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Checking protected administration access…</div></section></main>;
  }

  return <>{children}</>;
}
