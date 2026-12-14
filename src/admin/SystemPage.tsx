import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const recTypes = [
  { name: "Content-based", value: 38, color: "#7c3aed" },
  { name: "Collaborative", value: 29, color: "#a855f7" },
  { name: "Hybrid", value: 33, color: "#6d28d9" },
];

const apiUsage = [
  { hour: "00", requests: 1200 }, { hour: "04", requests: 890 }, { hour: "08", requests: 3400 },
  { hour: "12", requests: 6200 }, { hour: "16", requests: 8100 }, { hour: "20", requests: 5600 }, { hour: "23", requests: 2900 },
];

const errors = [
  { time: "10:32", type: "Timeout", endpoint: "/api/recommend", count: 3 },
  { time: "11:45", type: "Rate Limit", endpoint: "/api/search", count: 12 },
  { time: "14:12", type: "404", endpoint: "/api/movie/999", count: 1 },
];

const TOOLTIP_STYLE = { contentStyle: { background: "#12121e", border: "1px solid rgba(124,58,237,0.2)", borderRadius: 10, color: "#e8e3ff", fontSize: 12 } };

const METRICS = [
  { label: "Total Recommendations (24h)", value: "142,891", change: "+18%" },
  { label: "Avg Response Time", value: "84ms", change: "−12ms" },
  { label: "Content Recs (24h)", value: "54,298", change: "+14%" },
  { label: "Collaborative Recs (24h)", value: "41,322", change: "+8%" },
  { label: "Hybrid Recs (24h)", value: "47,271", change: "+24%" },
  { label: "Search Queries (24h)", value: "28,904", change: "+6%" },
  { label: "API Calls (24h)", value: "891,234", change: "+19%" },
  { label: "Error Rate", value: "0.08%", change: "−0.02%" },
];

export default function SystemPage() {
  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white font-['Outfit']">System Usage</h1>
        <p className="text-sm text-[var(--muted-foreground)] mt-1">Recommendation engine and API performance</p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {METRICS.map((m) => (
          <div key={m.label} className="glass rounded-xl p-4 border border-[var(--border)]">
            <p className="text-2xl font-black text-white font-['Outfit']">{m.value}</p>
            <p className="text-xs text-[var(--muted-foreground)] mt-1 mb-1">{m.label}</p>
            <span className={`text-xs font-semibold ${m.change.includes("+") ? "text-green-400" : "text-blue-400"}`}>{m.change} today</span>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_280px] gap-6 mb-6">
        <div className="glass rounded-xl p-5 border border-[var(--border)]">
          <h3 className="text-sm font-semibold text-white mb-4">API Requests (24h)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={apiUsage}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="hour" tick={{ fill: "#7a7a9d", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7a7a9d", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TOOLTIP_STYLE} />
              <Line type="monotone" dataKey="requests" stroke="#a855f7" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-xl p-5 border border-[var(--border)]">
          <h3 className="text-sm font-semibold text-white mb-4">Recommendation Type Split</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={recTypes} cx="50%" cy="50%" outerRadius={70} dataKey="value" stroke="none">
                {recTypes.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}%`]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {recTypes.map((r) => (
              <div key={r.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: r.color }} />
                  <span className="text-[var(--muted-foreground)]">{r.name}</span>
                </div>
                <span className="text-white font-semibold font-mono">{r.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Errors */}
      <div className="glass rounded-xl p-5 border border-[var(--border)]">
        <h3 className="text-sm font-semibold text-white mb-4">Recent Errors</h3>
        {errors.length === 0 ? (
          <p className="text-sm text-[var(--muted-foreground)]">No errors in the last 24 hours.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  {["Time", "Error Type", "Endpoint", "Count"].map((col) => (
                    <th key={col} className="text-left px-3 py-2 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {errors.map((e, i) => (
                  <tr key={i} className="border-b border-[var(--border)] last:border-0">
                    <td className="px-3 py-2 text-sm font-mono text-[var(--muted-foreground)]">{e.time}</td>
                    <td className="px-3 py-2"><span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-red-400/10 text-red-400 border border-red-400/30">{e.type}</span></td>
                    <td className="px-3 py-2 text-sm font-mono text-[var(--card-foreground)]">{e.endpoint}</td>
                    <td className="px-3 py-2 text-sm font-mono text-white">{e.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
