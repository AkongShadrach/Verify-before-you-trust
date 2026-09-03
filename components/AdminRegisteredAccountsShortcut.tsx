"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/browser-client";

export default function AdminRegisteredAccountsShortcut() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname !== "/admin/statistics") return;
    const supabase = createClient();
    let active = true;
    void supabase.rpc("is_root_admin").then(({ data }) => {
      if (active) setVisible(data === true);
    });
    return () => { active = false; };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div style={{ background: "#081525", borderBottom: "1px solid rgba(244,180,0,.28)", padding: "10px 24px", display: "flex", justifyContent: "flex-end" }}>
      <Link href="/admin/users/accounts" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 14px", borderRadius: 9, background: "rgba(244,180,0,.12)", border: "1px solid rgba(244,180,0,.48)", color: "#fff", fontWeight: 800, textDecoration: "none" }}>
        Registered Accounts →
      </Link>
    </div>
  );
}
