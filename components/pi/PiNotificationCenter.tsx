"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, CheckCheck, X } from "lucide-react";

type PiNotification = {
  id: string;
  type: string;
  title: string;
  body: string;
  data: Record<string, unknown> | null;
  read_at: string | null;
  created_at: string;
};

function dataString(data: Record<string, unknown> | null, key: string): string | null {
  const value = data?.[key];
  return typeof value === "string" && value.length > 0 && !value.includes("/") && !value.includes("..") ? value : null;
}

function safeDestination(item: PiNotification): string | null {
  const data = item.data;
  const scenario = dataString(data, "scenario_slug");
  const moduleSlug = dataString(data, "module_slug");
  const lessonId = dataString(data, "lesson_id");
  const matchId = dataString(data, "match_id");
  const communityId = dataString(data, "community_id");

  // Prefer a feature-specific destination, using identifiers emitted with the event.
  if (item.type === "simulation_completed" && scenario) return `/pi/dashboard/simulations/${encodeURIComponent(scenario)}`;
  if (item.type === "adventure_episode_completed" && scenario) return `/pi/dashboard/adventure/${encodeURIComponent(scenario)}`;
  if (item.type === "academy_lesson_completed" && moduleSlug && lessonId) {
    return `/pi/dashboard/academy/module/${encodeURIComponent(moduleSlug)}/lessons/${encodeURIComponent(lessonId)}`;
  }
  if (item.type === "academy_module_completed" && moduleSlug) return `/pi/dashboard/academy/module/${encodeURIComponent(moduleSlug)}`;
  if (item.type.startsWith("competition_match_") || item.type === "competition_opponent_ready" || item.type === "competition_opponent_unready" || item.type === "competition_countdown_started" || item.type === "competition_started" || item.type === "competition_completed") {
    if (matchId) return `/pi/dashboard/competition/matches/${encodeURIComponent(matchId)}`;
  }
  if (item.type.startsWith("competition_invitation_")) return "/pi/dashboard/competition/invitations";
  if (item.type.startsWith("community_connection_")) return "/pi/dashboard/competition/communities/connections";
  if (item.type.startsWith("intercommunity_competition_")) return "/pi/dashboard/competition/intercommunity";
  if (item.type.startsWith("community_competition_event_") || item.type === "community_competition_event_created") {
    if (communityId) return `/pi/dashboard/competition/communities/${encodeURIComponent(communityId)}/events`;
    return "/pi/dashboard/competition/communities";
  }
  if (item.type === "academy_assessment_submitted") return "/pi/dashboard/assessment";
  if (item.type === "security_clinic_personal_completed") return "/pi/dashboard/security/personal";
  if (item.type === "security_clinic_business_completed") return "/pi/dashboard/security/business/assessment";
  if (item.type === "achievement_unlocked" || item.type === "level_up") return "/pi/dashboard/security/progress";
  // Every Premium-related notification should open the Premium Management Centre.\n  if (item.type.startsWith("premium_")) return "/pi/dashboard/premium";

  const href = data?.href;
  return typeof href === "string" && href.startsWith("/pi/dashboard") && !href.startsWith("//") ? href : null;
}

export default function PiNotificationCenter() {
  const router = useRouter();
  const [items, setItems] = useState<PiNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [panelPosition, setPanelPosition] = useState<{ top: number; right: number } | null>(null);


  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/pi/notifications", {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Notifications could not be loaded.");
      setItems(Array.isArray(result.notifications) ? result.notifications : []);
      setUnreadCount(Number.isFinite(result.unread_count) ? result.unread_count : 0);
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Notifications could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      if (active && document.visibilityState === "visible") void load();
    };
    void load();
    const interval = window.setInterval(refresh, 20000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [load]);

  const markRead = useCallback(async (notification: PiNotification) => {
    if (notification.read_at) return true;
    try {
      const response = await fetch("/api/pi/notifications", {
        method: "PATCH",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "read", notification_id: notification.id }),
      });
      if (!response.ok) throw new Error("The notification could not be marked as read.");
      const readAt = new Date().toISOString();
      setItems((current) => current.map((item) =>
        item.id === notification.id ? { ...item, read_at: readAt } : item
      ));
      setUnreadCount((count) => Math.max(0, count - 1));
      return true;
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "The notification could not be updated.");
      return false;
    }
  }, []);

  async function markAllRead() {
    if (unreadCount === 0 || updating) return;
    setUpdating(true);
    setErrorMessage(null);
    try {
      const response = await fetch("/api/pi/notifications", {
        method: "PATCH",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "all" }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Notifications could not be updated.");
      const readAt = new Date().toISOString();
      setItems((current) => current.map((item) => ({ ...item, read_at: item.read_at || readAt })));
      setUnreadCount(0);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Notifications could not be updated.");
    } finally {
      setUpdating(false);
    }
  }

  async function openNotification(item: PiNotification) {
    const saved = await markRead(item);
    if (!saved) return;
    setOpen(false);
    const href = safeDestination(item);
    if (href) router.push(href);
  }

  function toggleNotifications() {
    if (!open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPanelPosition({
        top: rect.bottom,
        right: Math.max(12, window.innerWidth - rect.right),
      });
    }
    setOpen((value) => !value);
  }

  return (
    <div className="cybakong-notification-center">
      <button
        ref={triggerRef}
        type="button"
        className="cybakong-notification-trigger"
        aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications"}
        aria-expanded={open}
        onClick={toggleNotifications}
      >
        <Bell size={20} />
        {unreadCount > 0 && <span className="cybakong-notification-count">{unreadCount > 99 ? "99+" : unreadCount}</span>}
      </button>

      {open && (
        <>
          <button className="cybakong-notification-backdrop" type="button" aria-label="Close notifications" onClick={() => setOpen(false)} />
          <section className="cybakong-notification-panel" aria-label="Notifications" style={panelPosition ? { top: panelPosition.top, right: panelPosition.right } : undefined}>
            <header className="cybakong-notification-header">
              <div><strong>Notifications</strong><small>{unreadCount ? `${unreadCount} unread` : "You're all caught up"}</small></div>
              <div className="cybakong-notification-actions">
                {unreadCount > 0 && <button type="button" aria-label="Mark all as read" onClick={() => void markAllRead()} disabled={updating}><CheckCheck size={17} /></button>}
                <button type="button" aria-label="Close notifications" onClick={() => setOpen(false)}><X size={17} /></button>
              </div>
            </header>
            {errorMessage && <p className="cybakong-notification-error" role="alert">{errorMessage}</p>}
            <div className="cybakong-notification-list" aria-live="polite">
              {loading ? <p className="cybakong-notification-empty">Loading notifications…</p> :
                items.length === 0 ? <p className="cybakong-notification-empty">No notifications yet. Your competition updates and important CybaKong activity will appear here.</p> :
                items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cybakong-notification-item ${item.read_at ? "is-read" : "is-unread"}`}
                    onClick={() => void openNotification(item)}
                  >
                    <span className="cybakong-notification-item-title"><strong>{item.title}</strong>{!item.read_at && <i aria-label="Unread" />}</span>
                    <span className="cybakong-notification-body">{item.body}</span>
                    <time dateTime={item.created_at}>{new Date(item.created_at).toLocaleString()}</time>
                  </button>
                ))
              }
            </div>
            <footer className="cybakong-notification-footer">Showing your latest 40 notifications</footer>
          </section>
        </>
      )}

      <style jsx global>{`
        .cybakong-notification-center{position:relative;z-index:190;display:flex;align-items:center}
        .cybakong-notification-trigger{position:relative;display:grid;place-items:center;width:44px;height:44px;border:1px solid rgba(112,220,211,.32);border-radius:13px;background:rgba(5,27,38,.96);color:#a5f0e4;box-shadow:0 8px 28px rgba(0,0,0,.24);cursor:pointer}
        .cybakong-notification-trigger:hover{background:#123b47;border-color:rgba(112,220,211,.7)}
        .cybakong-notification-count{position:absolute;top:-6px;right:-6px;min-width:19px;height:19px;padding:0 4px;display:grid;place-items:center;border:2px solid #071c28;border-radius:999px;background:#ff6378;color:#fff;font-size:10px;font-weight:900}
        .cybakong-notification-backdrop{position:fixed;inset:0;z-index:180;border:0;background:transparent}
        .cybakong-notification-panel{position:fixed;top:120px;right:20px;z-index:191;width:min(410px,calc(100vw - 24px));max-height:min(72vh,620px);display:flex;flex-direction:column;overflow:hidden;border:1px solid rgba(112,220,211,.28);border-radius:16px;background:#071c28;color:#e9f8fb;box-shadow:0 22px 70px rgba(0,0,0,.52)}
        .cybakong-notification-header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid rgba(140,204,211,.15);background:#0b2938}
        .cybakong-notification-header strong{display:block!important;color:#f4fbff!important;-webkit-text-fill-color:#f4fbff!important;font-size:15px;font-weight:850;letter-spacing:.01em}.cybakong-notification-header small{display:block;margin-top:3px;color:#8eb4bf;font-size:11px}
        .cybakong-notification-actions{display:flex;gap:5px}.cybakong-notification-actions button{display:grid;place-items:center;width:32px;height:32px;border:1px solid rgba(112,220,211,.2);border-radius:8px;background:rgba(255,255,255,.04);color:#b9f5ec;cursor:pointer}.cybakong-notification-actions button:disabled{opacity:.5;cursor:wait}
        .cybakong-notification-error{margin:0;padding:9px 13px;border-bottom:1px solid rgba(255,110,110,.2);background:rgba(255,110,110,.08);color:#ffc0c0;font-size:11px;line-height:1.45}
        .cybakong-notification-list{display:grid;gap:6px;overflow:auto;padding:8px}
        .cybakong-notification-item{display:grid;gap:6px;width:100%;padding:12px;text-align:left;border:1px solid transparent;border-radius:10px;background:rgba(255,255,255,.025);color:#eaf7fa;cursor:pointer}
        .cybakong-notification-item.is-unread{border-color:rgba(112,220,211,.18);background:rgba(67,180,168,.09)}
        .cybakong-notification-item:hover{background:rgba(67,180,168,.15)}
        .cybakong-notification-item-title{display:flex;align-items:center;justify-content:space-between;gap:8px}.cybakong-notification-item-title strong{color:#eaf7fa!important;-webkit-text-fill-color:#eaf7fa!important;font-size:12px;font-weight:800}.cybakong-notification-item-title i{width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:#66e4d4}
        .cybakong-notification-body{color:#b8d1d8;font-size:11px;line-height:1.5;overflow-wrap:anywhere}
        .cybakong-notification-item time{color:#789da8;font-size:10px}
        .cybakong-notification-empty{margin:0;padding:30px 16px;text-align:center;color:#91b1bc;font-size:12px;line-height:1.55}
        .cybakong-notification-footer{padding:10px 13px;border-top:1px solid rgba(140,204,211,.13);color:#779ca8;font-size:10px}
        @media(max-width:600px){.cybakong-notification-panel{max-height:68vh}}
      `}</style>
    </div>
  );
}
