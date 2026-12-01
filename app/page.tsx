import { redirect } from "next/navigation";

// On the Pi Testnet deployment, open CybaKong directly at the root URL.
// The main production branch keeps the public VERIFY BEFORE YOU TRUST homepage.
export default function Home() {
  redirect("/pi");
}
