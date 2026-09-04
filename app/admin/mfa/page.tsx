import { Suspense } from "react";
import RootAdminMfaClient from "./mfa-client";

export default function RootAdminMfaPage() {
  return (
    <Suspense fallback={<main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Checking Root Admin security…</div></section></main>}>
      <RootAdminMfaClient />
    </Suspense>
  );
}
