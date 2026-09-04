import { redirect } from "next/navigation";

export default function SecurityHubSettingsRedirect() {
  redirect("/security-hub/settings/account");
}
