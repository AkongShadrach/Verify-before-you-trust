"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import DashboardCardVisibilitySettings from "@/components/DashboardCardVisibilitySettings";
import SecurityHubMfaCard from "@/components/SecurityHubMfaCard";
import SecurityHubActivityCard from "@/components/SecurityHubActivityCard";
import SecurityActivityTimeline from "@/components/SecurityActivityTimeline";
import SecurityHubSettingsNav from "@/components/SecurityHubSettingsNav";
import FileInputName from "@/components/FileInputName";
import AssessmentImprovementLinks from "@/components/AssessmentImprovementLinks";
import PracticalSkillLessonLinks from "@/components/PracticalSkillLessonLinks";
import SecurityHubAccountBar from "@/components/SecurityHubAccountBar";

export default function SecurityHubLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isSettings = pathname === "/security-hub/settings" || pathname === "/security-hub/settings/account";
  return <>
    {isSettings && <><SecurityHubSettingsNav /><DashboardCardVisibilitySettings /><SecurityHubMfaCard /><SecurityHubActivityCard /><SecurityActivityTimeline /><FileInputName /></>}
    {pathname === "/security-hub/assessment" && <AssessmentImprovementLinks />}
    {pathname === "/security-hub/practical" && <PracticalSkillLessonLinks />}
    <div className="security-hub-shell">
      <SecurityHubAccountBar />
      {children}
    </div>
    <style>{`

      .security-hub-shell{
        position:relative;
        min-height:100%;
      }
      .security-hub-shell .security-hub-account-bar{
        position:absolute;
        top:0;
        left:0;
        right:0;
        width:100%;
        height:0;
        padding:0 38px;
        pointer-events:none;
      }
      .security-hub-shell .security-hub-account-menu{
        top:9px;
      }
      /* On phones, place the floating profile control beside Explore,
         below the two-row Security Command navigation instead of over it. */
      @media (max-width:760px){
        .security-hub-shell .security-hub-account-menu{
          top:300px;
          right:18px;
        }
        .security-hub-shell .security-hub-account-bar{
          padding:0 18px;
        }
      }

      .security-hub-account-bar{
        position:relative;
        z-index:70;
        width:100%;
        height:0;
        padding:0 38px;
        background:transparent;
        pointer-events:none;
      }
      .security-hub-account-menu{
        position:absolute;
        top:10px;
        right:38px;
        pointer-events:auto;
      }
      .security-hub-account-trigger{
        display:inline-flex;
        align-items:center;
        gap:5px;
        border:1px solid rgba(244,180,0,.62);
        background:rgba(255,255,255,.88);
        color:var(--blue);
        border-radius:999px;
        padding:4px 7px 4px 4px;
        cursor:pointer;
        box-shadow:0 8px 22px rgba(11,61,92,.08),0 0 0 4px rgba(244,180,0,.05);
        transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease;
      }
      .security-hub-account-trigger:hover{
        transform:translateY(-1px);
        border-color:var(--gold);
        box-shadow:0 11px 25px rgba(11,61,92,.12),0 0 0 5px rgba(244,180,0,.08);
      }
      .security-hub-account-avatar{
        width:48px;
        height:48px;
        border-radius:50%;
        overflow:hidden;
        display:grid;
        place-items:center;
        background:var(--blue);
        color:#fff;
        font-size:.95rem;
        font-weight:900;
      }
      .security-hub-account-avatar img,
      .security-hub-account-summary-avatar img{
        width:100%;
        height:100%;
        display:block;
        object-fit:cover;
      }
      .security-hub-account-chevron{transition:transform .18s ease}
      .security-hub-account-chevron.open{transform:rotate(180deg)}
      .security-hub-account-panel{
        position:absolute;
        right:0;
        top:calc(100% + 10px);
        width:285px;
        padding:8px;
        border:1px solid var(--line);
        border-radius:18px;
        background:var(--white);
        color:var(--ink);
        box-shadow:0 18px 45px rgba(11,61,92,.16);
        z-index:80;
      }
      .security-hub-account-summary{
        display:flex;
        align-items:center;
        gap:11px;
        padding:9px 9px 12px;
        border-bottom:1px solid var(--line);
        margin-bottom:5px;
        min-width:0;
      }
      .security-hub-account-summary-avatar{
        width:46px;
        height:46px;
        flex:0 0 auto;
        overflow:hidden;
        display:grid;
        place-items:center;
        border-radius:50%;
        background:var(--blue);
        color:#fff;
        font-weight:900;
      }
      .security-hub-account-summary div{min-width:0}
      .security-hub-account-summary strong,
      .security-hub-account-summary span,
      .security-hub-account-summary small{
        display:block;
        overflow:hidden;
        text-overflow:ellipsis;
        white-space:nowrap;
      }
      .security-hub-account-summary strong{font-size:.88rem}
      .security-hub-account-summary span{margin-top:2px;color:var(--muted);font-size:.72rem}
      .security-hub-account-summary small{
        margin-top:4px;
        color:var(--muted);
        font-size:.7rem;
        font-weight:750;
      }
      .security-hub-account-summary small i{
        display:inline-block;
        width:7px;
        height:7px;
        margin-right:5px;
        border-radius:50%;
        background:#32b879;
      }
      .security-hub-account-link{
        width:100%;
        min-height:45px;
        display:flex;
        align-items:center;
        gap:11px;
        padding:10px 11px;
        border:0;
        border-radius:11px;
        background:transparent;
        color:inherit;
        font-size:.82rem;
        font-weight:750;
        text-decoration:none;
        text-align:left;
        cursor:pointer;
        box-sizing:border-box;
      }
      .security-hub-account-link:hover{
        background:rgba(18,97,141,.08);
        color:var(--blue2);
      }
      .security-hub-account-signout{font-family:inherit}
      @media(max-width:900px){
        .security-hub-account-bar{
          padding:0 38px;
        }
        .security-hub-account-menu{
          top:9px;
          right:38px;
        }
        .security-hub-account-avatar{width:50px;height:50px}
        .security-hub-account-panel{
          width:min(290px,calc(100vw - 44px));
          right:0;
        }
      }
      @media(max-width:560px){
        /* Place the account avatar beside Explore, below the two-row command nav.
           This later mobile rule must match the intended position instead of
           overriding it with the old top:72px value. */
        .security-hub-shell .security-hub-account-menu{
          top:300px;
          right:42px;
        }
        .security-hub-account-bar{
          height:0;
          padding:0 18px;
        }
        .security-hub-account-trigger{padding:3px 6px 3px 3px}
        .security-hub-account-avatar{width:50px;height:50px}
      }
    `}</style>
    {isSettings && <style>{`
      .settings-stack{gap:22px}.settings-card{border-radius:22px;padding:30px 32px;box-shadow:0 10px 30px rgba(11,61,92,.055)}.settings-card h2{font-size:clamp(2rem,4vw,2.75rem);letter-spacing:-.045em;margin:8px 0 14px}.settings-card>p{font-size:1rem;line-height:1.65;max-width:760px}.settings-card label{color:var(--ink);font-weight:750;font-size:.92rem}.settings-card input:not([type="checkbox"]):not([type="file"]),.settings-card select,.settings-card textarea{width:100%;min-height:46px;margin-top:7px;padding:11px 14px;border:1.5px solid #cbd6dd;border-radius:11px;background:#fff;color:var(--ink);box-shadow:inset 0 1px 2px rgba(11,61,92,.035);outline:none;transition:border-color .16s ease,box-shadow .16s ease}.settings-card input:not([type="checkbox"]):not([type="file"]):focus,.settings-card select:focus,.settings-card textarea:focus{border-color:var(--user-accent,#0b4f71);box-shadow:0 0 0 3px rgba(11,79,113,.10)}.settings-card input[readonly]{background:#f8fafb;color:var(--muted)}.settings-grid{gap:18px 22px}.settings-card .actions{margin:20px 0 8px;gap:10px}.settings-card .button{min-height:46px;border-radius:11px;padding:11px 18px}.settings-card .button.primary{box-shadow:0 7px 18px rgba(11,61,92,.10)}.segmented{display:flex;flex-wrap:wrap;gap:8px;margin-top:9px}.segmented button{min-height:44px;padding:9px 18px;border:1.5px solid #cbd6dd;border-radius:11px;background:#fff;color:var(--ink);font-weight:750;display:inline-flex;align-items:center;justify-content:center;gap:7px;transition:.16s ease}.segmented button:hover{border-color:var(--user-accent,#0b4f71);transform:translateY(-1px)}.segmented button.selected{border-color:var(--user-accent,#0b4f71);background:#fffaf0;box-shadow:0 0 0 1px rgba(11,79,113,.12)}.accent-grid{display:flex;flex-wrap:wrap;gap:13px;margin-top:10px}.accent-grid button{width:48px;height:48px;padding:5px;border:2px solid transparent;border-radius:50%;background:transparent;color:transparent;font-size:0;display:grid;place-items:center;position:relative}.accent-grid button span{width:36px;height:36px;border-radius:50%;display:block;box-shadow:0 3px 8px rgba(0,0,0,.13)}.accent-grid button.selected{border-color:var(--user-accent,#0b4f71)}.accent-grid button.selected svg{position:absolute;color:#fff;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}.settings-card input[type="file"]{width:100%;max-width:390px;margin-top:9px;color:var(--muted)}.settings-card input[type="file"]::file-selector-button{border:1px solid #cbd6dd;border-radius:9px;background:#fff;color:var(--ink);padding:8px 13px;font-weight:700;margin-right:9px;cursor:pointer}.settings-card hr{border:0;border-top:1px solid var(--line);margin:25px 0 20px}.settings-card .settings-row{padding:14px 0;border-color:var(--line)}@media(max-width:700px){.settings-card{padding:24px 22px;border-radius:19px}.settings-card h2{font-size:2rem}.settings-grid{grid-template-columns:1fr}.segmented button{flex:1 1 auto}.accent-grid{gap:10px}}
    `}</style>}
  </>;
}
