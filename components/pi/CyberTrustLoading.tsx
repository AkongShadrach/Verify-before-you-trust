import Image from "next/image";

export default function CyberTrustLoading({ message = "Loading CyberTrust…" }: { message?: string }) {
  return (
    <main className="ct-dashboard-loading" role="status" aria-live="polite">
      <div className="ct-loading-mark">
        <Image src="/cybertrust-shield-v2.webp" alt="CyberTrust" width={100} height={100} priority />
      </div>
      <p>{message}</p>
    </main>
  );
}
