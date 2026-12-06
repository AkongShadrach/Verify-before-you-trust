import { redirect } from "next/navigation";

export default function PublicSimulationsPage() {
  redirect("/pi/dashboard/simulations");
}
