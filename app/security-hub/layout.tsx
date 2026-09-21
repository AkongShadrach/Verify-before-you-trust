"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import SecurityHubViewSelector from "@/components/SecurityHubViewSelector";
import DashboardCardVisibilitySettings from "@/components/DashboardCardVisibilitySettings";
import SecurityHubMfaCard from "@/components/SecurityHubMfaCard";
import SecurityHubActivityCard from "@/components/SecurityHubActivityCard";
import SecurityActivityTimeline from "@/components/SecurityActivityTimeline";
import SecurityHubSettingsNav from "@/components/SecurityHubSettingsNav";
import FileInputName from "@/components/FileInputName";
import AssessmentImprovementLinks from "@/components/AssessmentImprovementLinks";
import PracticalSkillLessonLinks from "@/components/PracticalSkillLessonLinks";

export default function SecurityHubLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isSettings = pathname === "/security-hub/settings" || pathname === "/security-hub/settings/account";
  return <>
    {(pathname === "/security-hub/practical" || pathname === "/security-hub/assessment") && <section className="section" style={{ paddingTop: "1.25rem", paddingBottom: 0 }}><SecurityHubViewSelector active={pathname === "/security-hub/assessment" ? "assessment" : "practical"} /></section>}
    {isSettings && <><SecurityHubSettingsNav /><DashboardCardVisibilitySettings /><SecurityHubMfaCard /><SecurityHubActivityCard /><SecurityActivityTimeline /><FileInputName /></>}
    {pathname === "/security-hub/assessment" && <AssessmentImprovementLinks />}
    {pathname === "/security-hub/practical" && <PracticalSkillLessonLinks />}
    {children}
    {isSettings && <style>{`
      .settings-stack{gap:22px}.settings-card{border-radius:22px;padding:30px 32px;box-shadow:0 10px 30px rgba(11,61,92,.055)}.settings-card h2{font-size:clamp(2rem,4vw,2.75rem);letter-spacing:-.045em;margin:8px 0 14px}.settings-card>p{font-size:1rem;line-height:1.65;max-width:760px}.settings-card label{color:var(--ink);font-weight:750;font-size:.92rem}.settings-card input:not([type="checkbox"]):not([type="file"]),.settings-card select,.settings-card textarea{width:100%;min-height:46px;margin-top:7px;padding:11px 14px;border:1.5px solid #cbd6dd;border-radius:11px;background:#fff;color:var(--ink);box-shadow:inset 0 1px 2px rgba(11,61,92,.035);outline:none;transition:border-color .16s ease,box-shadow .16s ease}.settings-card input:not([type="checkbox"]):not([type="file"]):focus,.settings-card select:focus,.settings-card textarea:focus{border-color:var(--user-accent,#0b4f71);box-shadow:0 0 0 3px rgba(11,79,113,.10)}.settings-card input[readonly]{background:#f8fafb;color:var(--muted)}.settings-grid{gap:18px 22px}.settings-card .actions{margin:20px 0 8px;gap:10px}.settings-card .button{min-height:46px;border-radius:11px;padding:11px 18px}.settings-card .button.primary{box-shadow:0 7px 18px rgba(11,61,92,.10)}.segmented{display:flex;flex-wrap:wrap;gap:8px;margin-top:9px}.segmented button{min-height:44px;padding:9px 18px;border:1.5px solid #cbd6dd;border-radius:11px;background:#fff;color:var(--ink);font-weight:750;display:inline-flex;align-items:center;justify-content:center;gap:7px;transition:.16s ease}.segmented button:hover{border-color:var(--user-accent,#0b4f71);transform:translateY(-1px)}.segmented button.selected{border-color:var(--user-accent,#0b4f71);background:#fffaf0;box-shadow:0 0 0 1px rgba(11,79,113,.12)}.accent-grid{display:flex;flex-wrap:wrap;gap:13px;margin-top:10px}.accent-grid button{width:48px;height:48px;padding:5px;border:2px solid transparent;border-radius:50%;background:transparent;color:transparent;font-size:0;display:grid;place-items:center;position:relative}.accent-grid button span{width:36px;height:36px;border-radius:50%;display:block;box-shadow:0 3px 8px rgba(0,0,0,.13)}.accent-grid button.selected{border-color:var(--user-accent,#0b4f71)}.accent-grid button.selected svg{position:absolute;color:#fff;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}.settings-card input[type="file"]{width:100%;max-width:390px;margin-top:9px;color:var(--muted)}.settings-card input[type="file"]::file-selector-button{border:1px solid #cbd6dd;border-radius:9px;background:#fff;color:var(--ink);padding:8px 13px;font-weight:700;margin-right:9px;cursor:pointer}.settings-card hr{border:0;border-top:1px solid var(--line);margin:25px 0 20px}.settings-card .settings-row{padding:14px 0;border-color:var(--line)}@media(max-width:700px){.settings-card{padding:24px 22px;border-radius:19px}.settings-card h2{font-size:2rem}.settings-grid{grid-template-columns:1fr}.segmented button{flex:1 1 auto}.accent-grid{gap:10px}}
    `}</style>}
  </>;
}
