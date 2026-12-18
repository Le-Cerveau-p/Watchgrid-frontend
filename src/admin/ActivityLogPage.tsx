import { useEffect, useState } from "react";
import { adminApi, type AdminActivity } from "../api/client";

export default function ActivityLogPage() {
  const [logs, setLogs] = useState<AdminActivity[]>([]);
  useEffect(() => { adminApi.activity().then(setLogs).catch(() => setLogs([])); }, []);
  const [search, setSearch] = useState("");

  const filtered = logs.filter((l) =>
    l.action.toLowerCase().includes(search.toLowerCase()) ||
    l.user.toLowerCase().includes(search.toLowerCase()) ||
    String(l.target).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white font-['Outfit']">Activity Log</h1>
        <p className="text-sm text-[var(--muted-foreground)] mt-1">Audit trail for all admin and system actions</p>
      </div>

      <div className="relative mb-6 max-w-sm">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search logs..." className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all" />
      </div>

      <div className="glass rounded-xl border border-[var(--border)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border)]">
                {["Timestamp", "User / System", "Action", "Target", "Status"].map((col) => (
                  <th key={col} className="text-left px-4 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider whitespace-nowrap">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id} className="border-b border-[var(--border)] hover:bg-white/3 transition-colors">
                  <td className="px-4 py-3 text-xs font-mono text-[var(--muted-foreground)] whitespace-nowrap">{new Date(log.timestamp).toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm text-[var(--card-foreground)] whitespace-nowrap">
                    {log.user === "System" ? (
                      <span className="flex items-center gap-1.5">
                        <span className="text-[#a855f7]">⚙</span>
                        <span className="text-[#a855f7]">System</span>
                      </span>
                    ) : log.user}
                  </td>
                  <td className="px-4 py-3 text-sm text-white">{log.action}</td>
                  <td className="px-4 py-3 text-sm text-[var(--muted-foreground)]">{log.target}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-400/10 text-green-400 border border-green-400/30">
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 border-t border-[var(--border)]">
          <p className="text-xs text-[var(--muted-foreground)]">Showing {filtered.length} of {ACTIVITY_LOG.length} entries</p>
        </div>
      </div>
    </div>
  );
}
