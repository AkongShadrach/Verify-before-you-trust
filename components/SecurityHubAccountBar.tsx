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

export default function SecurityHubAccountBar({ variant, anchored = false }: { variant?: "default" | "discovery" | "community" | "intercommunity"; anchored?: boolean }) {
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
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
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
    <div ref={rootRef} className={`security-hub-account-bar${variant === "discovery" ? " security-hub-account-bar-discovery" : variant === "community" ? " security-hub-account-bar-community" : variant === "intercommunity" ? " security-hub-account-bar-intercommunity" : ""}${anchored ? " security-hub-account-bar-anchored" : ""}`}>
      <style jsx global>{`
        .security-hub-account-bar-discovery,.security-hub-account-bar-community,.security-hub-account-bar-intercommunity{position:absolute;top:0;left:0;right:0;width:100%;height:0;padding:0 38px;z-index:70;pointer-events:none;box-sizing:border-box}
        .security-hub-account-bar-discovery .security-hub-account-menu{position:absolute;top:285px;right:38px;pointer-events:auto;z-index:75}
        .security-hub-account-bar-community .security-hub-account-menu{position:absolute;top:230px;right:38px;pointer-events:auto;z-index:75}
        .security-hub-account-bar-intercommunity .security-hub-account-menu{position:absolute;top:285px;right:38px;pointer-events:auto;z-index:75}
        .security-hub-account-bar-discovery .security-hub-account-trigger,.security-hub-account-bar-community .security-hub-account-trigger,.security-hub-account-bar-intercommunity .security-hub-account-trigger{position:relative;display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(244,180,0,.62);background:rgba(255,255,255,.94);color:#0b3d5c;border-radius:999px;padding:4px 7px 4px 4px;box-shadow:0 5px 18px rgba(0,0,0,.18)}
        .security-hub-account-bar-discovery .security-hub-account-avatar,.security-hub-account-bar-community .security-hub-account-avatar,.security-hub-account-bar-intercommunity .security-hub-account-avatar{width:48px;height:48px;flex:0 0 48px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#0b3d5c;color:#fff;font-size:.95rem;font-weight:900}
        .security-hub-account-bar-discovery .security-hub-account-avatar img,.security-hub-account-bar-discovery .security-hub-account-summary-avatar img,.security-hub-account-bar-community .security-hub-account-avatar img,.security-hub-account-bar-community .security-hub-account-summary-avatar img,.security-hub-account-bar-intercommunity .security-hub-account-avatar img,.security-hub-account-bar-intercommunity .security-hub-account-summary-avatar img{width:100%;height:100%;max-width:100%;max-height:100%;display:block;object-fit:cover}
        .security-hub-account-bar-discovery .security-hub-account-panel,.security-hub-account-bar-community .security-hub-account-panel,.security-hub-account-bar-intercommunity .security-hub-account-panel{position:absolute;right:0;top:calc(100% + 10px);width:min(285px,calc(100vw - 36px));padding:8px;border:1px solid #d9e2e8;border-radius:18px;background:#fff;color:#17212b;box-shadow:0 18px 45px rgba(11,61,92,.16);z-index:80;box-sizing:border-box}
        .security-hub-account-bar-intercommunity .security-hub-account-summary{display:flex;align-items:center;gap:12px;min-width:0;padding:10px}
        .security-hub-account-bar-intercommunity .security-hub-account-summary-avatar{width:52px;height:52px;min-width:52px;max-width:52px;flex:0 0 52px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#0b3d5c;color:#fff;font-size:1rem;font-weight:900;box-sizing:border-box}
        .security-hub-account-bar-intercommunity .security-hub-account-summary-avatar img{width:100%;height:100%;min-width:100%;min-height:100%;max-width:100%;max-height:100%;object-fit:cover;display:block;border-radius:50%}
        .security-hub-account-bar-intercommunity .security-hub-account-summary>div{min-width:0;flex:1}
        .security-hub-account-bar-intercommunity .security-hub-account-panel{display:flex;flex-direction:column;gap:5px;overflow:hidden}
        .security-hub-account-bar-intercommunity .security-hub-account-summary{width:100%;box-sizing:border-box;overflow:hidden}
        .security-hub-account-bar-intercommunity .security-hub-account-summary strong{display:block;color:#17212b;font-size:1rem;line-height:1.3;overflow-wrap:anywhere}
        .security-hub-account-bar-intercommunity .security-hub-account-summary>div>span{display:block;margin-top:3px;color:#59636d;font-size:.78rem;line-height:1.35;overflow-wrap:anywhere;word-break:break-word}
        .security-hub-account-bar-intercommunity .security-hub-account-summary small{display:block;margin-top:5px;color:#78838d;font-size:.76rem}
        .security-hub-account-bar-intercommunity .security-hub-account-link{width:100%;min-width:0;box-sizing:border-box;display:flex;align-items:center;justify-content:flex-start;gap:12px;padding:11px 12px;border:0;border-radius:10px;background:transparent;color:#243746;text-decoration:none;font:inherit;font-size:.9rem;line-height:1.25;text-align:left;white-space:normal;cursor:pointer}
        .security-hub-account-bar-intercommunity .security-hub-account-link svg{width:19px;height:19px;min-width:19px;flex:0 0 19px}
        .security-hub-account-bar-intercommunity .security-hub-account-link span{min-width:0;overflow-wrap:anywhere}
        .security-hub-account-bar-intercommunity .security-hub-account-link:hover,.security-hub-account-bar-intercommunity .security-hub-account-link:focus-visible{background:#eef6f9;outline:none}
        .security-hub-account-bar-intercommunity .security-hub-account-notifications{padding:8px 12px}
        .security-hub-account-bar-intercommunity .security-hub-account-signout{margin-top:3px;color:#a52e38;background:#fff5f5}
        .security-hub-account-bar-intercommunity .security-hub-account-signout:disabled{opacity:.6;cursor:wait}

        @media(max-width:760px){.security-hub-account-bar-discovery,.security-hub-account-bar-community,.security-hub-account-bar-intercommunity{padding:0 18px}.security-hub-account-bar-discovery .security-hub-account-menu,.security-hub-account-bar-community .security-hub-account-menu,.security-hub-account-bar-intercommunity .security-hub-account-menu{right:18px}}
      `}</style>
      <style jsx global>{`.security-hub-account-bar-anchored{position:absolute!important;top:1rem!important;right:1rem!important;left:auto!important;width:auto!important;height:auto!important;min-height:0!important;padding:0!important;margin:0!important;z-index:70!important;pointer-events:auto!important;box-sizing:border-box;display:block!important}
.security-hub-account-bar-anchored .security-hub-account-menu{position:relative!important;display:block!important;width:auto!important;height:auto!important}
.security-hub-account-bar-anchored .security-hub-account-trigger{position:relative!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;padding:4px 7px 4px 4px!important;border:1px solid rgba(244,180,0,.62)!important;border-radius:999px!important;background:rgba(255,255,255,.94)!important;color:#0b3d5c!important;box-sizing:border-box!important;line-height:1!important}
.security-hub-account-bar-anchored .security-hub-account-avatar{display:grid!important;place-items:center!important;width:48px!important;height:48px!important;min-width:48px!important;max-width:48px!important;min-height:48px!important;max-height:48px!important;flex:0 0 48px!important;overflow:hidden!important;border-radius:50%!important;box-sizing:border-box!important}
.security-hub-account-bar-anchored .security-hub-account-avatar img,.security-hub-account-bar-anchored .security-hub-account-summary-avatar img{display:block!important;width:100%!important;height:100%!important;min-width:100%!important;max-width:100%!important;min-height:100%!important;max-height:100%!important;object-fit:cover!important;border-radius:50%!important}
.security-hub-account-bar-anchored .security-hub-account-panel{position:absolute!important;top:calc(100% + 12px)!important;right:0!important;left:auto!important;width:min(340px,calc(100vw - 32px))!important;max-width:calc(100vw - 24px)!important;height:auto!important;max-height:min(72vh,600px)!important;overflow-y:auto!important;overflow-x:hidden!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:4px!important;padding:12px!important;border:1px solid #d9e2e8!important;border-radius:22px!important;background:#fff!important;color:#17212b!important;box-sizing:border-box!important;box-shadow:0 18px 45px rgba(11,61,92,.16)!important;z-index:100!important}
.security-hub-account-bar-anchored .security-hub-account-summary{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:12px!important;width:100%!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;overflow:hidden!important;padding:10px 8px 16px!important;margin:0 0 8px!important;border-bottom:1px solid #d9e2e8!important}
.security-hub-account-bar-anchored .security-hub-account-summary-avatar{display:grid!important;place-items:center!important;width:50px!important;height:50px!important;min-width:50px!important;max-width:50px!important;min-height:50px!important;max-height:50px!important;flex:0 0 50px!important;overflow:hidden!important;border-radius:50%!important;box-sizing:border-box!important}
.security-hub-account-bar-anchored .security-hub-account-summary>div{display:flex!important;flex:1 1 auto!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:3px!important;min-width:0!important;max-width:100%!important;overflow:hidden!important}
.security-hub-account-bar-anchored .security-hub-account-summary strong{display:block!important;width:100%!important;max-width:100%!important;margin:0!important;color:#17212b!important;font-size:15px!important;font-weight:850!important;line-height:1.3!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
.security-hub-account-bar-anchored .security-hub-account-summary>div>span{display:block!important;width:100%!important;max-width:100%!important;margin:0!important;color:#64727d!important;font-size:12px!important;line-height:1.35!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
.security-hub-account-bar-anchored .security-hub-account-summary small{display:flex!important;align-items:center!important;gap:6px!important;margin:2px 0 0!important;color:#64727d!important;font-size:12px!important;font-weight:700!important;line-height:1.3!important}
.security-hub-account-bar-anchored .security-hub-account-summary small i{display:inline-block!important;width:7px!important;height:7px!important;flex:0 0 7px!important;border-radius:50%!important;background:#32b879!important}
.security-hub-account-bar-anchored .security-hub-account-link{position:relative!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:14px!important;width:100%!important;min-width:0!important;min-height:54px!important;margin:0!important;padding:12px 10px!important;border:0!important;border-radius:12px!important;background:transparent!important;color:#17212b!important;font-family:inherit!important;font-size:15px!important;font-weight:800!important;line-height:1.3!important;text-align:left!important;text-decoration:none!important;white-space:normal!important;box-sizing:border-box!important;cursor:pointer!important}
.security-hub-account-bar-anchored .security-hub-account-link svg{display:block!important;width:21px!important;height:21px!important;min-width:21px!important;flex:0 0 21px!important}
.security-hub-account-bar-anchored .security-hub-account-link span{display:inline!important;min-width:0!important;max-width:100%!important;overflow-wrap:anywhere!important}
.security-hub-account-bar-anchored .security-hub-account-link:hover,.security-hub-account-bar-anchored .security-hub-account-link:focus-visible{background:#eef6f9!important;outline:none!important}
.security-hub-account-bar-anchored .security-hub-account-notifications{padding:8px 10px!important}
.security-hub-account-bar-anchored .security-hub-account-signout{margin-top:2px!important;color:#a52e38!important;background:#fff5f5!important}
.security-hub-account-bar-anchored .security-hub-account-signout:disabled{opacity:.6!important;cursor:wait!important}
.security-hub-account-bar-anchored .security-hub-account-notification-badge{position:absolute!important;top:-5px!important;right:27px!important;z-index:5!important;min-width:19px!important;height:19px!important;padding:0 4px!important;display:grid!important;place-items:center!important;border:2px solid #fff!important;border-radius:999px!important;background:#ef4058!important;color:#fff!important;font-size:10px!important;font-weight:900!important;line-height:1!important;box-shadow:0 2px 7px rgba(0,0,0,.22)!important}
@media(max-width:420px){.security-hub-account-bar-anchored .security-hub-account-panel{width:min(330px,calc(100vw - 28px))!important;max-width:calc(100vw - 20px)!important;padding:10px!important}.security-hub-account-bar-anchored .security-hub-account-link{min-height:50px!important;font-size:14px!important}}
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
              <NotificationBell placement="menu" menuVisible={open} onUnreadCount={setUnreadNotifications} />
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
