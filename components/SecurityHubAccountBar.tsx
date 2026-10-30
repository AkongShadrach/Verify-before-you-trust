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

export default function SecurityHubAccountBar() {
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
    <div ref={rootRef} className="security-hub-account-bar">
      <style jsx global>{`.security-hub-account-trigger{position:relative}.security-hub-account-notification-badge{position:absolute;top:-5px;right:27px;z-index:5;min-width:19px;height:19px;padding:0 4px;display:grid;place-items:center;border:2px solid #fff;border-radius:999px;background:#ef4058;color:#fff;font-size:10px;font-weight:900;line-height:1;box-shadow:0 2px 7px rgba(0,0,0,.22)}`}</style>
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
