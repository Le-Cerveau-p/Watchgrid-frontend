import { useEffect, useState } from "react";
import { adminApi, type AdminStats } from "../api/client";

const cards: Array<[string, keyof AdminStats]> = [["Total Users", "users"], ["Active Users", "active_users"], ["Movies", "movies"], ["Movie Requests", "requests"], ["Recommendations", "recommendation_events"], ["Comments", "comments"], ["Searches", "searches"]];

export default function DashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { adminApi.stats().then(setStats).catch((e) => setError(e instanceof Error ? e.message : "Unable to load statistics")); }, []);
  return <div className="min-h-screen p-6 md:p-8"><div className="mb-8"><h1 className="text-3xl font-black text-white font-['Outfit']">Dashboard</h1><p className="text-[var(--muted-foreground)] mt-1 text-sm">Live platform statistics</p></div>
    {error && <p className="text-sm text-red-400 mb-4">{error}</p>}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{cards.map(([label, key]) => <div key={key} className="glass rounded-xl p-5 border border-[var(--border)]"><p className="text-2xl font-black text-white font-['Outfit']">{stats ? stats[key].toLocaleString() : "—"}</p><p className="text-xs text-[var(--muted-foreground)] mt-1">{label}</p><span className="inline-block text-[10px] mt-3 px-2 py-0.5 rounded-full text-blue-400 bg-blue-400/10">Live</span></div>)}</div>
    <div className="glass rounded-xl p-6 border border-[var(--border)] mt-6"><h2 className="text-sm font-semibold text-white">Analytics history</h2><p className="text-sm text-[var(--muted-foreground)] mt-2">Historical charts will appear when time-series analytics are enabled. No sample or fabricated values are displayed.</p></div>
  </div>;
}
