"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Bell, CheckCheck, X } from "lucide-react";
import { createClient } from "@/lib/browser-client";

type NotificationRow = {
  id: string;
  type: string;
  title: string;
  body: string;
  data: Record<string, unknown> | null;
  read_at: string | null;
  created_at: string;
  source?: "public" | "legacy";
};

function notificationDestination(item: NotificationRow): string | null {
  const data = item.data ?? {};
  const safeInternalPath = (value: unknown): string | null =>
    typeof value === "string" && value.startsWith("/") && !value.startsWith("//") ? value : null;

  const competitionId = typeof data.competition_id === "string" ? data.competition_id : null;
  const invitationId = typeof data.invitation_id === "string" ? data.invitation_id : null;
  const connectionId = typeof data.connection_id === "string" ? data.connection_id : null;
  const matchId = typeof data.match_id === "string" ? data.match_id : null;
  const type = item.type.toLowerCase();

  // Premium and subscription notifications must always open the single
  // authoritative Premium Management page. Older event records may carry
  // data.href pointing at the public pricing/payment-history page instead.
  if (
    type.includes("premium") ||
    type.startsWith("subscription_") ||
    type.startsWith("subscription.")
  ) {
    return "/pi/dashboard/premium";
  }

  // Roster events are preparation-room actions. Older notification records
  // store the general competitions overview as data.href, so route these
  // specific event types to the matching competition room before honoring it.
  const rosterNotification =
    type === "intercommunity_roster_changed" ||
    type === "intercommunity_roster_submitted" ||
    type === "intercommunity_rosters_both_submitted";
  if (rosterNotification && competitionId) {
    return `/competition/communities/intercommunity/room/${encodeURIComponent(competitionId)}`;
  }

  // For all other notification types, prefer the exact safe destination
  // attached by the event that created the notification.
  const explicitHref = safeInternalPath(data.href);
  if (explicitHref) return explicitHref;

  if (invitationId || type.includes("competition_invitation")) {
    return invitationId
      ? `/competition/invitations#invitation-${encodeURIComponent(invitationId)}`
      : "/competition/invitations";
  }
  if (connectionId || type.includes("community_connection")) {
    return connectionId
      ? `/competition/communities/connections?connection=${encodeURIComponent(connectionId)}`
      : "/competition/communities/connections";
  }
  if (type.includes("team_size") && competitionId) {
    return `/competition/communities/intercommunity/room/${encodeURIComponent(competitionId)}#team-size-proposal`;
  }
  if (matchId) return `/competition/matches/${encodeURIComponent(matchId)}`;
  if (competitionId && (type.includes("intercommunity") || type.includes("community_competition"))) {
    return `/competition/communities/intercommunity?competition=${encodeURIComponent(competitionId)}`;
  }
  if (type.includes("intercommunity") || type.includes("community_competition")) {
    return "/competition/communities/intercommunity";
  }
  if (type.includes("competition")) return "/competition";
  if (type.includes("community")) return "/competition/communities";
  if (type.includes("security") || type.includes("assessment") || type.includes("incident")) return "/security-hub";
  if (type.includes("profile") || type.includes("account")) return "/profile";
  return null;
}

export default function NotificationBell({ placement = "floating", menuVisible = true, onUnreadCount, onNavigate }: { placement?: "floating" | "menu" | "topbar"; menuVisible?: boolean; onUnreadCount?: (count: number) => void; onNavigate?: () => void }) {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [items, setItems] = useState<NotificationRow[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [replacementActionMessage, setReplacementActionMessage] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const unreadCount = useMemo(() => items.filter((item) => !item.read_at).length, [items]);
  useEffect(() => { onUnreadCount?.(unreadCount); }, [unreadCount, onUnreadCount]);

  const load = useCallback(async (_uid?: string) => {
    try {
      const response = await fetch("/api/notifications", { method: "GET", credentials: "same-origin", cache: "no-store", headers: { Accept: "application/json" } });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Notifications could not be loaded.");
      setItems(Array.isArray(result.notifications) ? result.notifications as NotificationRow[] : []);
      setActionMessage(null);
    } catch (error) {
      console.error("Load public CybaKong notifications failed:", error);
      setActionMessage("Notifications could not be refreshed. Please try again.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => {
    let channel: ReturnType<ReturnType<typeof createClient>["channel"]> | null = null;
    let active = true;
    const supabase = createClient();

    void supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      const uid = data.user?.id ?? null;
      setUserId(uid);
      if (!uid) {
        setItems([]);
        setLoading(false);
        return;
      }
      void load(uid);
      channel = supabase
        .channel(`user-notifications-${uid}`)
        .on("postgres_changes", {
          event: "*",
          schema: "public",
          table: "user_notifications",
          filter: `user_id=eq.${uid}`,
        }, () => { void load(uid); })
        .on("postgres_changes", {
          event: "*",
          schema: "public",
          table: "cybakong_public_notifications",
          filter: `user_id=eq.${uid}`,
        }, () => { void load(uid); })
        .subscribe();
    });

    const refresh = () => { if (document.visibilityState === "visible") void load(); };
    const interval = window.setInterval(refresh, 20000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", refresh);
      if (channel) void supabase.removeChannel(channel);
    };
  }, [load]);

  async function respondToReplacementNotification(item: NotificationRow, accept: boolean) {
    const data = item.data ?? {};
    const competitionId = typeof data.competition_id === "string" ? data.competition_id : null;
    const affectedCommunityId = typeof data.affected_community_id === "string" ? data.affected_community_id : null;
    if (!competitionId || !affectedCommunityId) return;
    setUpdating(true);
    const { error } = await createClient().rpc("respond_intercommunity_replacement_request", {
      p_competition_id: competitionId,
      p_affected_community_id: affectedCommunityId,
      p_accept: accept,
    });
    if (error) {
      setReplacementActionMessage(error.message);
    } else {
      setReplacementActionMessage(accept ? "Replacement window opened for your community." : "Your current lineup remains unchanged.");
      await markRead(item.id, item.source ?? "legacy");
      await load();
    }
    setUpdating(false);
  }

  async function markRead(id: string, source: "public" | "legacy" = "legacy"): Promise<boolean> {
    if (!userId) return false;
    setActionMessage(null);
    try {
      const response = await fetch("/api/notifications", { method: "PATCH", credentials: "same-origin", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "read", notificationId: id, source }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "The notification could not be updated.");
      const readAt = result.read_at || new Date().toISOString();
      setItems((current) => current.map((item) => item.id === id && (item.source ?? "legacy") === source ? { ...item, read_at: readAt } : item));
      return true;
    } catch (error) {
      console.error("Mark notification read failed:", error);
      setActionMessage("We couldn't save this notification as read. Please try again.");
      return false;
    }
  }

  async function markAllRead() {
    if (!userId || unreadCount === 0 || updating) return;
    setUpdating(true); setActionMessage(null);
    try {
      const response = await fetch("/api/notifications", { method: "PATCH", credentials: "same-origin", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "all" }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Notifications could not be updated.");
      await load(userId);
    } catch (error) {
      console.error("Mark all notifications read failed:", error);
      setActionMessage("We couldn't save your notifications as read. Please try again.");
    } finally { setUpdating(false); }
  }

  if (!userId) return null;

  return (
    <div className={`notification-bell-wrap ${placement === "menu" ? "notification-bell-inline" : placement === "topbar" ? "notification-bell-topbar" : ""}`}>
      {placement === "menu" ? (menuVisible && <button className="notification-menu-trigger" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}><span className="notification-menu-icon"><Bell size={19} />{unreadCount > 0 && <span className="notification-badge">{unreadCount > 99 ? "99+" : unreadCount}</span>}</span><span>Notifications</span></button>) : <button className="notification-bell-button" type="button" aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications"} aria-expanded={open} onClick={() => setOpen((value) => !value)}><Bell size={19} />{unreadCount > 0 && <span className="notification-badge">{unreadCount > 99 ? "99+" : unreadCount}</span>}</button>}
      {open && typeof document !== "undefined" && createPortal(<>
        <button className="notification-dismiss-layer" aria-label="Close notifications" onClick={() => setOpen(false)} />
        <section data-account-menu-portal="true" className="notification-popover" aria-label="Notifications" onClick={(event) => event.stopPropagation()}>
          <header className="notification-popover-head">
            <div><strong>Notifications</strong><small>{unreadCount ? `${unreadCount} unread` : "You're all caught up"}</small></div>
            <div className="notification-head-actions">
              {unreadCount > 0 && <button type="button" onClick={() => void markAllRead()} disabled={updating} aria-label="Mark all as read"><CheckCheck size={17}/></button>}
              <button type="button" onClick={() => setOpen(false)} aria-label="Close"><X size={17}/></button>
            </div>
          </header>
          {actionMessage && <p className="notification-action-message" role="alert">{actionMessage}</p>}
          <div className="notification-list">
            {loading ? <p className="notification-empty">Loading notifications…</p> : items.length === 0 ? <p className="notification-empty">No notifications yet. Competition updates and important account activity will appear here.</p> :
              items.map((item) => {
                const href = notificationDestination(item);
                const content = <><span className="notification-item-top"><strong>{item.title}</strong>{!item.read_at && <i aria-label="Unread" />}</span><span className="notification-body">{item.body}</span><time>{new Date(item.created_at).toLocaleString()}</time></>;
                if (item.type === "intercommunity_replacement_decision") {
                  return <div key={item.id} className={`notification-item ${item.read_at ? "is-read" : "is-unread"}`}>{content}<div className="replacement-notification-actions"><button type="button" disabled={updating || Boolean(item.read_at)} onClick={() => void respondToReplacementNotification(item, true)}>Yes — open replacement</button><button type="button" disabled={updating || Boolean(item.read_at)} onClick={() => void respondToReplacementNotification(item, false)}>No — keep lineup</button></div>{replacementActionMessage && <span className="notification-body">{replacementActionMessage}</span>}</div>;
                }
                return href ? <a key={item.id} href={href} className={`notification-item ${item.read_at ? "is-read" : "is-unread"}`} onClick={async (event) => {
                  event.preventDefault();
                  event.stopPropagation();

                  // Persist the read state before leaving the notifications view.
                  if (!item.read_at) {
                    const saved = await markRead(item.id, item.source ?? "legacy");
                    if (!saved) return;
                  }

                  setOpen(false);
                  onNavigate?.();
                  router.push(href);
                }}>{content}</a> :
                  <button key={item.id} type="button" className={`notification-item ${item.read_at ? "is-read" : "is-unread"}`} onClick={(event) => {
                    event.stopPropagation();
                    if (!item.read_at) void markRead(item.id);
                  }}>{content}</button>;
              })}
          </div>
          <footer className="notification-popover-foot"><span>Showing your latest 30 notifications</span></footer>
        </section>
      </>, document.body)}
      <style jsx global>{`        .notification-menu-trigger{display:flex;align-items:center;gap:.8rem;width:100%;border:0;background:transparent;color:inherit;text-align:left;font:inherit;font-weight:inherit;cursor:pointer}.notification-menu-icon{position:relative;display:grid;place-items:center;width:2rem;height:2rem;border:1px solid rgba(103,217,255,.24);border-radius:.55rem;background:rgba(9,42,61,.92);color:#c9f3ff;flex:0 0 2rem}.notification-menu-trigger:hover{color:#a17000}.security-hub-account-notifications{display:flex;align-items:center;cursor:pointer}
        .security-hub-account-notifications .notification-bell-button{width:2rem;height:2rem;border-radius:.55rem;background:rgba(9,42,61,.92)}
        .security-hub-account-notifications .notification-popover{position:fixed;top:50%;left:50%;right:auto;transform:translate(-50%,-50%);width:min(52rem,calc(100vw - 2rem));max-height:min(78vh,42rem)}

        .notification-bell-wrap{position:fixed;top:200px;right:clamp(2.5rem,8vw,4rem);display:flex;align-items:center;margin:0;z-index:95}
        .notification-bell-wrap.notification-bell-inline{position:relative;top:auto;right:auto;display:flex;align-items:center;margin:0;z-index:110}
        .notification-bell-wrap.notification-bell-topbar{position:fixed!important;top:12px!important;left:auto!important;right:12px!important;bottom:auto!important;display:flex!important;align-items:center;margin:0!important;z-index:1004!important;transform:none!important}
        .notification-bell-button{position:relative;display:grid;place-items:center;width:2.55rem;height:2.55rem;border:1px solid rgba(103,217,255,.24);border-radius:.8rem;background:rgba(9,42,61,.92);color:#c9f3ff;cursor:pointer}
        .notification-bell-button:hover{border-color:rgba(103,217,255,.6);background:rgba(17,66,89,.96)}
        .notification-badge{position:absolute;top:-.35rem;right:-.35rem;min-width:1.15rem;height:1.15rem;padding:0 .2rem;display:grid;place-items:center;border:2px solid #06131f;border-radius:999px;background:#ff6478;color:white;font-size:.62rem;font-weight:900}
        .notification-dismiss-layer{position:fixed;inset:0;z-index:80;border:0;background:transparent;cursor:default}
        .notification-popover{position:fixed;top:50%;left:50%;right:auto;transform:translate(-50%,-50%);width:min(52rem,calc(100vw - 2rem));max-height:min(78vh,42rem);display:flex;flex-direction:column;overflow:hidden;border:1px solid rgba(103,217,255,.3);border-radius:1.1rem;background:#071b2a;box-shadow:0 24px 80px rgba(0,0,0,.62);z-index:100;color:#effaff}
        .notification-popover-head{display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:.9rem 1rem;border-bottom:1px solid rgba(120,190,214,.16);background:#0b2638}
        .notification-popover-head strong{display:block;font-size:.92rem;color:#effaff!important}.notification-popover-head small{display:block;margin-top:.2rem;color:#8eafbd!important;font-size:.68rem}
        .notification-head-actions{display:flex;gap:.35rem}.notification-head-actions button{display:grid;place-items:center;width:2rem;height:2rem;border:1px solid rgba(117,205,230,.18);border-radius:.6rem;background:rgba(255,255,255,.04);color:#bfeeff;cursor:pointer}
        .notification-action-message{margin:0;padding:.55rem .9rem;background:rgba(255,112,112,.1);color:#ffc3c3;font-size:.7rem;line-height:1.4;border-bottom:1px solid rgba(255,112,112,.2)}
        .notification-list{overflow:auto;padding:.45rem;display:grid;gap:.35rem}
        .notification-item{display:grid;gap:.38rem;width:100%;padding:.75rem .8rem;text-align:left;text-decoration:none;border:1px solid transparent;border-radius:.7rem;background:rgba(255,255,255,.025);color:#eaf7fc;cursor:pointer}
        .notification-item.is-unread{background:rgba(61,177,214,.09);border-color:rgba(103,217,255,.16)}
        .notification-item:hover{background:rgba(61,177,214,.14)}
        .notification-item-top{display:flex;align-items:center;justify-content:space-between;gap:.5rem}.notification-item-top strong{font-size:.79rem;color:#f3fbff}
        .notification-item-top i{width:.48rem;height:.48rem;flex:0 0 .48rem;border-radius:50%;background:#62ddff}
        .notification-body{font-size:.74rem;line-height:1.45;color:#b5ced9;overflow-wrap:anywhere}
        .notification-item time{font-size:.63rem;color:#789aa9}
        .replacement-notification-actions{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:.35rem}.replacement-notification-actions button{border:1px solid rgba(103,217,255,.28);border-radius:.55rem;padding:.5rem .65rem;background:#123d52;color:#e8faff;font-size:.7rem;font-weight:800;cursor:pointer}.replacement-notification-actions button:disabled{opacity:.5;cursor:not-allowed}
        .notification-empty{padding:1.2rem .8rem;margin:0;text-align:center;color:#91afbc;font-size:.76rem;line-height:1.5}
        .notification-popover-foot{padding:.6rem .9rem;border-top:1px solid rgba(120,190,214,.13);color:#7699a8;font-size:.62rem}
        @media(max-width:520px){.notification-popover{position:fixed;top:4.2rem;left:.65rem;right:.65rem;transform:none;width:auto;max-height:70vh}.notification-bell-wrap:not(.notification-bell-inline):not(.notification-bell-topbar){top:200px;right:clamp(2.5rem,8vw,4rem);margin:0}}
      `}</style>
    </div>
  );
}
