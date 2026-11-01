"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, LayoutDashboard, LogOut, Settings, UserRound } from "lucide-react";
import NotificationBell from "@/components/NotificationBell";
import { createClient } from "@/lib/browser-client";

type ProfileUser = {
  email: string;
  displayName: string;
  avatarUrl: string | null;
};

export default function SecurityHubAccountBar({ placement = "floating" }: { placement?: "floating" | "inline" | "competition" }) {
  const [user, setUser] = useState<ProfileUser | null>(null);
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    async function loadUser() {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (!active) return;

      if (!authUser) {
        setUser(null);
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("display_name, username, avatar_url")
        .eq("id", authUser.id)
        .maybeSingle();

      if (!active) return;

      setUser({
        email: authUser.email ?? "",
        displayName:
          profile?.display_name ||
          profile?.username ||
          authUser.email?.split("@")[0] ||
          "Account",
        avatarUrl: profile?.avatar_url || null,
      });
    }

    void loadUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      void loadUser();
    });

    const handleProfileChanged = () => void loadUser();
    window.addEventListener("vbt-profile-changed", handleProfileChanged);

    return () => {
      active = false;
      subscription.unsubscribe();
      window.removeEventListener("vbt-profile-changed", handleProfileChanged);
    };
  }, []);

  useEffect(() => {
    const supabase = createClient();
    let active = true;
    let channel: ReturnType<typeof supabase.channel> | null = null;

    async function loadUnread() {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (!active || !authUser) return;
      const { count, error } = await supabase
        .from("user_notifications")
        .select("id", { count: "exact", head: true })
        .eq("user_id", authUser.id)
        .is("read_at", null);
      if (active && !error) setUnreadNotifications(count ?? 0);
      if (!channel) {
        channel = supabase.channel(`account-notification-badge-${authUser.id}`)
          .on("postgres_changes", { event: "*", schema: "public", table: "user_notifications", filter: `user_id=eq.${authUser.id}` }, () => { void loadUnread(); })
          .subscribe();
      }
    }

    void loadUnread();
    return () => {
      active = false;
      if (channel) void supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      const target = event.target;
      // The notification panel is rendered in a React portal outside rootRef.
      // Treat it as part of this account menu so tapping a notification does
      // not unmount the panel before its click handler can run.
      if (target instanceof Element && target.closest('[data-account-menu-portal="true"]')) return;
      if (!rootRef.current?.contains(target as Node)) setOpen(false);
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  async function signOut() {
    setSigningOut(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    setOpen(false);
    setUser(null);
    window.location.href = "/";
  }

  if (!user) return null;

  const label = user.displayName || "Account";
  const initial = label.trim().charAt(0).toUpperCase() || "A";

  return (
    <div ref={rootRef} className={`security-hub-account-bar${placement === "inline" ? " security-hub-account-bar-inline" : placement === "competition" ? " security-hub-account-bar-competition" : ""}`}>
      <style jsx global>{`
        html body .security-hub-account-bar{position:absolute!important;top:1rem!important;right:1rem!important;left:auto!important;bottom:auto!important;width:auto!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important;display:block!important;z-index:90!important;pointer-events:auto!important;box-sizing:border-box!important}
        /* Competition pages place the reusable avatar 40px below the collapsed command-grid toggle. */
        html body .security-hub-account-bar-competition{top:calc(1rem + 40px)!important}
        html body .security-hub-account-bar .security-hub-account-menu{position:relative!important;top:auto!important;right:auto!important;left:auto!important;bottom:auto!important;width:auto!important;height:auto!important;display:block!important;z-index:91!important}
        html body .security-hub-account-bar .security-hub-account-trigger{position:relative!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;margin:0!important;padding:4px 7px 4px 4px!important;border:1px solid rgba(244,180,0,.72)!important;border-radius:999px!important;background:#fff!important;color:#0b3d5c!important;box-shadow:0 5px 18px rgba(0,0,0,.16)!important;box-sizing:border-box!important;line-height:1!important}
        html body .security-hub-account-bar .security-hub-account-avatar{display:grid!important;place-items:center!important;width:48px!important;height:48px!important;min-width:48px!important;max-width:48px!important;min-height:48px!important;max-height:48px!important;flex:0 0 48px!important;overflow:hidden!important;border-radius:50%!important;background:#0b3d5c!important;color:#fff!important;box-sizing:border-box!important}
        html body .security-hub-account-bar .security-hub-account-avatar img,html body .security-hub-account-bar .security-hub-account-summary-avatar img{display:block!important;width:100%!important;height:100%!important;min-width:100%!important;max-width:100%!important;min-height:100%!important;max-height:100%!important;object-fit:cover!important;border-radius:50%!important}
        html body .security-hub-account-bar .security-hub-account-panel{position:absolute!important;top:calc(100% + 12px)!important;right:0!important;left:auto!important;bottom:auto!important;width:min(340px,calc(100vw - 32px))!important;max-width:calc(100vw - 24px)!important;height:auto!important;max-height:min(72vh,600px)!important;overflow-x:hidden!important;overflow-y:auto!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:4px!important;margin:0!important;padding:12px!important;border:1px solid #d9e2e8!important;border-radius:22px!important;background:#fff!important;color:#17212b!important;box-sizing:border-box!important;box-shadow:0 18px 45px rgba(11,61,92,.16)!important;z-index:100!important}
        html body .security-hub-account-bar .security-hub-account-summary{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:12px!important;width:100%!important;min-width:0!important;max-width:100%!important;margin:0 0 8px!important;padding:10px 8px 16px!important;border-bottom:1px solid #d9e2e8!important;overflow:hidden!important;box-sizing:border-box!important;text-align:left!important}
        html body .security-hub-account-bar .security-hub-account-summary-avatar{display:grid!important;place-items:center!important;width:50px!important;height:50px!important;min-width:50px!important;max-width:50px!important;min-height:50px!important;max-height:50px!important;flex:0 0 50px!important;overflow:hidden!important;border-radius:50%!important;box-sizing:border-box!important}
        html body .security-hub-account-bar .security-hub-account-summary>div{display:flex!important;flex:1 1 0!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:3px!important;min-width:0!important;width:0!important;max-width:100%!important;overflow:hidden!important;text-align:left!important}
        html body .security-hub-account-bar .security-hub-account-summary strong{display:block!important;width:100%!important;max-width:100%!important;margin:0!important;color:#17212b!important;font-size:15px!important;font-weight:850!important;line-height:1.3!important;text-align:left!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
        html body .security-hub-account-bar .security-hub-account-summary>div>span{display:block!important;width:100%!important;max-width:100%!important;margin:0!important;color:#64727d!important;font-size:12px!important;line-height:1.35!important;text-align:left!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
        html body .security-hub-account-bar .security-hub-account-summary small{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:6px!important;width:100%!important;margin:2px 0 0!important;color:#64727d!important;font-size:12px!important;font-weight:700!important;line-height:1.3!important;text-align:left!important}
        html body .security-hub-account-bar .security-hub-account-summary small i{display:inline-block!important;width:7px!important;height:7px!important;flex:0 0 7px!important;border-radius:50%!important;background:#32b879!important}
        html body .security-hub-account-bar .security-hub-account-link{position:relative!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:14px!important;width:100%!important;min-width:0!important;min-height:54px!important;margin:0!important;padding:12px 10px!important;border:0!important;border-radius:12px!important;background:transparent!important;color:#17212b!important;font-family:inherit!important;font-size:15px!important;font-weight:800!important;line-height:1.3!important;text-align:left!important;text-decoration:none!important;white-space:normal!important;box-sizing:border-box!important;cursor:pointer!important}
        html body .security-hub-account-bar .security-hub-account-link svg{display:block!important;width:21px!important;height:21px!important;min-width:21px!important;flex:0 0 21px!important}
        html body .security-hub-account-bar .security-hub-account-link span{display:inline!important;min-width:0!important;max-width:100%!important;overflow-wrap:anywhere!important}
        html body .security-hub-account-bar .security-hub-account-link:hover,html body .security-hub-account-bar .security-hub-account-link:focus-visible{background:#eef6f9!important;outline:none!important}
        html body .security-hub-account-bar .security-hub-account-notifications{padding:8px 10px!important}
        html body .security-hub-account-bar .security-hub-account-signout{margin-top:4px!important;background:#c62828!important;color:#fff!important;border:1px solid #b71c1c!important;border-radius:12px!important}
        html body .security-hub-account-bar .security-hub-account-signout:hover,html body .security-hub-account-bar .security-hub-account-signout:focus-visible{background:#a91f1f!important;color:#fff!important}
        html body .security-hub-account-bar .security-hub-account-signout:disabled{opacity:.65!important;cursor:wait!important}
        html body .security-hub-account-bar .security-hub-account-notification-badge{position:absolute!important;top:-5px!important;right:27px!important;z-index:5!important;min-width:19px!important;height:19px!important;padding:0 4px!important;display:grid!important;place-items:center!important;border:2px solid #fff!important;border-radius:999px!important;background:#ef4058!important;color:#fff!important;font-size:10px!important;font-weight:900!important;line-height:1!important;box-shadow:0 2px 7px rgba(0,0,0,.22)!important}
        html body .security-hub-account-bar-inline{position:relative!important;inset:auto!important;width:100%!important;height:auto!important;min-height:64px!important;margin:0!important;padding:8px 16px!important;display:flex!important;align-items:center!important;justify-content:flex-end!important;pointer-events:auto!important;z-index:120!important;box-sizing:border-box!important}
        html body .security-hub-account-bar-inline .security-hub-account-menu{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;display:block!important}
        html body .security-hub-account-bar-inline .security-hub-account-panel{top:calc(100% + 8px)!important;right:0!important;left:auto!important;z-index:200!important}
        @media(max-width:420px){html body .security-hub-account-bar .security-hub-account-panel{width:min(330px,calc(100vw - 28px))!important;max-width:calc(100vw - 20px)!important;padding:10px!important}html body .security-hub-account-bar .security-hub-account-link{min-height:50px!important;font-size:14px!important}}
      `}</style>
      <div className="security-hub-account-menu">
        <button
          type="button"
          className="security-hub-account-trigger"
          aria-label="Open account menu"
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="security-hub-account-avatar">
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt="" />
            ) : (
              initial
            )}
          </span>
          {unreadNotifications > 0 && <span className="security-hub-account-notification-badge">{unreadNotifications > 99 ? "99+" : unreadNotifications}</span>}
          <ChevronDown
            size={17}
            className={open ? "security-hub-account-chevron open" : "security-hub-account-chevron"}
            aria-hidden="true"
          />
        </button>

        {open && (
          <div className="security-hub-account-panel" role="menu">
            <div className="security-hub-account-summary">
              <span className="security-hub-account-summary-avatar">
                {user.avatarUrl ? <img src={user.avatarUrl} alt="" /> : initial}
              </span>
              <div>
                <strong>{label}</strong>
                <span>{user.email}</span>
                <small><i /> Signed in</small>
              </div>
            </div>

            <Link href="/security-hub" className="security-hub-account-link" onClick={() => setOpen(false)}>
              <LayoutDashboard size={19} />
              <span>Security Hub</span>
            </Link>

            <Link href="/security-hub/settings/account#profile" className="security-hub-account-link" onClick={() => setOpen(false)}>
              <UserRound size={19} />
              <span>Profile</span>
            </Link>

            <Link href="/security-hub/settings/account#appearance" className="security-hub-account-link" onClick={() => setOpen(false)}>
              <Settings size={19} />
              <span>Settings</span>
            </Link>

            <div className="security-hub-account-link security-hub-account-notifications" role="none">
              <NotificationBell placement="menu" menuVisible={open} onUnreadCount={setUnreadNotifications} onNavigate={() => setOpen(false)} />
            </div>

            <button
              type="button"
              className="security-hub-account-link security-hub-account-signout"
              onClick={signOut}
              disabled={signingOut}
            >
              <LogOut size={19} />
              <span>{signingOut ? "Signing out…" : "Sign out"}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
