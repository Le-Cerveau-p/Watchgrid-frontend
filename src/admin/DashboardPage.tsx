import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area,
} from "recharts";
import { ADMIN_STATS } from "../data/movies";

const STAT_CARDS = [
  { label: "Total Users", value: ADMIN_STATS.totalUsers.toLocaleString(), change: "+12%", icon: "👥", color: "#7c3aed" },
  { label: "Active Users", value: ADMIN_STATS.activeUsers.toLocaleString(), change: "+8%", icon: "🟢", color: "#10b981" },
  { label: "Total Movies", value: ADMIN_STATS.totalMovies.toLocaleString(), change: "+34", icon: "🎬", color: "#f59e0b" },
  { label: "Movie Requests", value: ADMIN_STATS.movieRequests.toLocaleString(), change: "+23", icon: "📋", color: "#ec4899" },
  { label: "Recommendations", value: (ADMIN_STATS.recommendationsGenerated / 1000).toFixed(0) + "K", change: "+18%", icon: "🤖", color: "#8b5cf6" },
  { label: "Watched Movies", value: (ADMIN_STATS.watchedMovies / 1000).toFixed(0) + "K", change: "+22%", icon: "✅", color: "#06b6d4" },
  { label: "User Ratings", value: (ADMIN_STATS.userRatings / 1000).toFixed(0) + "K", change: "+15%", icon: "⭐", color: "#f59e0b" },
  { label: "System Usage", value: ADMIN_STATS.systemUsage + "%", change: "−2%", icon: "⚡", color: "#7c3aed" },
];

const registrations = [
  { month: "Jun", users: 1820 }, { month: "Jul", users: 2340 }, { month: "Aug", users: 2890 },
  { month: "Sep", users: 3120 }, { month: "Oct", users: 3680 }, { month: "Nov", users: 4210 },
];

const dailyActive = [
  { day: "Mon", users: 6400 }, { day: "Tue", users: 7200 }, { day: "Wed", users: 8100 },
  { day: "Thu", users: 7800 }, { day: "Fri", users: 9200 }, { day: "Sat", users: 10400 }, { day: "Sun", users: 9800 },
];

const topMovies = [
  { title: "Inception", watches: 4821 }, { title: "Interstellar", watches: 4112 },
  { title: "The Dark Knight", watches: 3890 }, { title: "Parasite", watches: 3234 }, { title: "Oppenheimer", watches: 2980 },
];

const TOOLTIP_STYLE = { contentStyle: { background: "#12121e", border: "1px solid rgba(124,58,237,0.2)", borderRadius: 10, color: "#e8e3ff", fontSize: 12 }, cursor: { fill: "rgba(124,58,237,0.06)" } };

export default function DashboardPage() {
  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white font-['Outfit']">Dashboard</h1>
        <p className="text-[var(--muted-foreground)] mt-1 text-sm">Overview of MovieRec platform metrics</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STAT_CARDS.map((card) => (
          <div key={card.label} className="glass rounded-xl p-4 border border-[var(--border)]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xl">{card.icon}</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${card.change.startsWith("+") ? "text-green-400 bg-green-400/10" : "text-red-400 bg-red-400/10"}`}>
                {card.change}
              </span>
            </div>
            <p className="text-2xl font-black text-white font-['Outfit']">{card.value}</p>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="glass rounded-xl p-5 border border-[var(--border)]">
          <h3 className="text-sm font-semibold text-white mb-4">User Registrations</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={registrations}>
              <defs>
                <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "#7a7a9d", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7a7a9d", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TOOLTIP_STYLE} />
              <Area type="monotone" dataKey="users" stroke="#7c3aed" strokeWidth={2} fill="url(#purpleGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-xl p-5 border border-[var(--border)]">
          <h3 className="text-sm font-semibold text-white mb-4">Daily Active Users</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dailyActive}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: "#7a7a9d", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7a7a9d", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TOOLTIP_STYLE} />
              <Bar dataKey="users" fill="#7c3aed" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Most watched */}
      <div className="glass rounded-xl p-5 border border-[var(--border)]">
        <h3 className="text-sm font-semibold text-white mb-4">Most Watched Movies</h3>
        <div className="space-y-3">
          {topMovies.map((m, i) => (
            <div key={m.title} className="flex items-center gap-3">
              <span className="text-[var(--muted-foreground)] text-xs font-mono w-4">{i + 1}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-white font-medium">{m.title}</span>
                  <span className="text-xs text-[var(--muted-foreground)]">{m.watches.toLocaleString()}</span>
                </div>
                <div className="h-1.5 bg-[var(--muted)] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7]"
                    style={{ width: `${(m.watches / topMovies[0].watches) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
