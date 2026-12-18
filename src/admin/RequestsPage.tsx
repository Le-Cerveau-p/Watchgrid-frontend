import { useEffect, useState } from "react";
import { adminApi, type AdminMovieRequest } from "../api/client";

const STATUS_CLASSES: Record<string, string> = {
  Pending: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  Reviewing: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  Approved: "text-purple-400 bg-purple-400/10 border-purple-400/30",
  Added: "text-green-400 bg-green-400/10 border-green-400/30",
  Rejected: "text-red-400 bg-red-400/10 border-red-400/30",
};

export default function RequestsPage() {
  const [requests, setRequests] = useState<AdminMovieRequest[]>([]);
  useEffect(() => { adminApi.requests().then(setRequests).catch(() => setRequests([])); }, []);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<AdminMovieRequest | null>(null);

  const filtered = requests.filter((r) => filter === "All" || r.status.toLowerCase() === filter.toLowerCase());

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white font-['Outfit']">Movie Requests</h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">{requests.length} total requests</p>
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {["All", "Pending", "Reviewing", "Approved", "Added", "Rejected"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === f ? "bg-[#7c3aed] text-white" : "border border-[var(--border)] text-[var(--muted-foreground)] hover:text-white hover:border-[#7c3aed]/40"}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="glass rounded-xl border border-[var(--border)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border)]">
                {["Movie", "Requested By", "Date", "Reason", "Status", "Actions"].map((col) => (
                  <th key={col} className="text-left px-4 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider whitespace-nowrap">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((req) => (
                <tr key={req.id} className="border-b border-[var(--border)] hover:bg-white/3 transition-colors">
                  <td className="px-4 py-3">
                    <p className="text-sm text-white font-medium">{req.title}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">{req.release_year || "—"}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-[var(--muted-foreground)] whitespace-nowrap">{req.user_id}</td>
                  <td className="px-4 py-3 text-sm text-[var(--muted-foreground)] whitespace-nowrap">{new Date(req.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-sm text-[var(--muted-foreground)] max-w-[200px] truncate">{req.reason}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_CLASSES[req.status[0].toUpperCase() + req.status.slice(1)] || ""}`}>
                      {req.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setSelected(req)} className="text-xs text-[var(--muted-foreground)] hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/5">Review</button>
                      {req.status.toLowerCase() === "pending" && (
                        <>
                          <button onClick={() => adminApi.updateRequest(req.id, "approved").then(() => adminApi.requests()).then(setRequests)} className="text-xs text-green-400 hover:text-green-300 transition-colors px-2 py-1 rounded-lg hover:bg-green-400/5">Approve</button>
                          <button onClick={() => adminApi.updateRequest(req.id, "rejected").then(() => adminApi.requests()).then(setRequests)} className="text-xs text-red-400 hover:text-red-300 transition-colors px-2 py-1 rounded-lg hover:bg-red-400/5">Reject</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative glass rounded-2xl p-6 w-full max-w-sm border border-[var(--border)]">
            <h3 className="text-lg font-bold text-white font-['Outfit'] mb-1">{selected.title} ({selected.release_year || "—"})</h3>
            <p className="text-xs text-[var(--muted-foreground)] mb-4">Requested by <span className="text-white">{selected.user_id}</span> on {new Date(selected.created_at).toLocaleDateString()}</p>
            {selected.reason && (
              <div className="bg-[var(--secondary)] rounded-xl p-3 mb-4">
                <p className="text-xs text-[var(--muted-foreground)] mb-1">Reason</p>
                <p className="text-sm text-[var(--card-foreground)]">{selected.reason}</p>
              </div>
            )}
            <div className="flex gap-2">
              {selected.status.toLowerCase() === "pending" && (
                <>
                  <button onClick={() => adminApi.updateRequest(selected.id, "approved").then(() => { setSelected(null); return adminApi.requests(); }).then(setRequests)} className="flex-1 py-2 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors">Approve</button>
                  <button onClick={() => adminApi.updateRequest(selected.id, "rejected").then(() => { setSelected(null); return adminApi.requests(); }).then(setRequests)} className="flex-1 py-2 rounded-xl bg-red-600/80 text-white text-sm font-semibold hover:bg-red-600 transition-colors">Reject</button>
                </>
              )}
              <button onClick={() => setSelected(null)} className="flex-1 py-2 rounded-xl border border-[var(--border)] text-sm text-[var(--muted-foreground)] hover:text-white">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
