import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { notificationApi, type ApiNotification } from "../api/client";
import { useAuth } from "../context/AuthContext";
import ProfileAvatar from "./ProfileAvatar";

const PUBLIC_LINKS = [
  { to: "/", label: "Home" },
  { to: "/discover", label: "Discover" },
  { to: "/search", label: "Search" },
];
const MEMBER_LINKS = [
  { to: "/recommend", label: "Recommend a Movie" },
  { to: "/my-movies", label: "My Movies" },
];

function relativeTime(value: string) {
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000));
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return new Date(value).toLocaleDateString();
}

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<ApiNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const { user, logout } = useAuth();
  const links = user ? [...PUBLIC_LINKS, ...MEMBER_LINKS] : PUBLIC_LINKS;

  const loadNotifications = () => {
    if (!user) return;
    notificationApi.list().then(result => {
      setNotifications(result.items);
      setUnreadCount(result.unread_count);
    }).catch(() => {});
  };

  useEffect(() => {
    setNotifOpen(false);
    setNotifications([]);
    setUnreadCount(0);
    if (!user) return;
    loadNotifications();
    const timer = window.setInterval(loadNotifications, 60_000);
    return () => window.clearInterval(timer);
  }, [user]);

  const isActive = (to: string) => to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  const openNotification = async (notification: ApiNotification) => {
    if (!notification.read) {
      await notificationApi.markRead(notification.id).catch(() => {});
      setNotifications(items => items.map(item => item.id === notification.id ? { ...item, read: true } : item));
      setUnreadCount(count => Math.max(0, count - 1));
    }
    setNotifOpen(false);
    if (notification.link) navigate(notification.link);
  };

  const markAllRead = async () => {
    await notificationApi.markAllRead().catch(() => {});
    setNotifications(items => items.map(item => ({ ...item, read: true })));
    setUnreadCount(0);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--border)]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7c3aed] to-[#a855f7] flex items-center justify-center"><span className="text-white font-bold text-sm font-['Outfit']">M</span></div>
          <span className="font-['Outfit'] font-700 text-lg text-white hidden sm:block">Movie<span className="text-[#a855f7]">Rec</span></span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map(link => <Link key={link.to} to={link.to} className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(link.to) ? "bg-[#7c3aed]/20 text-[#a855f7]" : "text-[var(--muted-foreground)] hover:text-white hover:bg-white/5"}`}>{link.label}</Link>)}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => navigate("/search")} aria-label="Search" className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-[var(--muted-foreground)] hover:text-white hover:bg-white/5 transition-all"><svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg></button>

          {user ? <div className="relative">
            <button onClick={() => { setNotifOpen(open => !open); if (!notifOpen) loadNotifications(); }} aria-label="Notifications" className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--muted-foreground)] hover:text-white hover:bg-white/5 transition-all relative"><svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>{unreadCount > 0 && <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-[#a855f7] text-white text-[9px] font-bold flex items-center justify-center">{unreadCount > 99 ? "99+" : unreadCount}</span>}</button>
            {notifOpen && <div className="absolute right-0 top-full mt-2 w-80 max-w-[calc(100vw-2rem)] glass rounded-xl shadow-2xl border border-[var(--border)] p-4">
              <div className="flex items-center justify-between mb-3"><p className="text-sm font-semibold text-white">Notifications</p>{unreadCount > 0 && <button onClick={markAllRead} className="text-[11px] text-[#c084fc] hover:text-white">Mark all read</button>}</div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? <p className="py-5 text-center text-xs text-[var(--muted-foreground)]">You are all caught up.</p> : notifications.map(notification => <button key={notification.id} onClick={() => openNotification(notification)} className={`w-full text-left py-3 px-2 border-b border-[var(--border)] last:border-0 rounded-lg hover:bg-white/5 ${notification.read ? "opacity-65" : "bg-[#7c3aed]/10"}`}><div className="flex gap-2"><span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${notification.read ? "bg-transparent" : "bg-[#a855f7]"}`} /><span><p className="text-xs font-semibold text-white">{notification.title}</p><p className="text-xs text-[var(--card-foreground)] mt-0.5">{notification.message}</p><p className="text-[11px] text-[var(--muted-foreground)] mt-1">{relativeTime(notification.created_at)}</p></span></div></button>)}
              </div>
            </div>}
          </div> : <div className="hidden sm:flex items-center gap-2"><Link to="/login" className="px-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-white">Sign in</Link><Link to="/register" className="px-3 py-2 rounded-lg bg-[#7c3aed] text-sm font-semibold text-white hover:bg-[#6d28d9]">Register</Link></div>}

          {user && <Link to="/profile" className="flex items-center gap-2 pl-2" aria-label="Profile"><ProfileAvatar name={user.display_name || user.username} size="sm" className="ring-2 ring-[#7c3aed]/50 hover:ring-[#a855f7] transition-all" /></Link>}
          {user && <button onClick={logout} className="hidden md:block text-xs text-[var(--muted-foreground)] hover:text-white">Sign out</button>}
          <button onClick={() => setMobileOpen(open => !open)} aria-label="Menu" className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-[var(--muted-foreground)] hover:text-white hover:bg-white/5 transition-all"><svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">{mobileOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}</svg></button>
        </div>
      </div>

      {mobileOpen && <div className="lg:hidden glass border-t border-[var(--border)] px-4 py-3 flex flex-col gap-1">{links.map(link => <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${isActive(link.to) ? "bg-[#7c3aed]/20 text-[#a855f7]" : "text-[var(--muted-foreground)] hover:text-white"}`}>{link.label}</Link>)}{!user && <><Link to="/login" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-sm text-[var(--muted-foreground)]">Sign in</Link><Link to="/register" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-lg bg-[#7c3aed] text-sm font-semibold text-white">Register</Link></>}</div>}
    </header>
  );
}
