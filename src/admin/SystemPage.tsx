import { useEffect, useState } from "react";
import { adminApi, type MovieSyncStatus } from "../api/client";

export default function SystemPage() {
  const [sync, setSync] = useState<MovieSyncStatus>({ state: "idle" });
  const [error, setError] = useState("");
  const refresh = () => adminApi.movieSyncStatus().then(setSync).catch((e) => setError(e instanceof Error ? e.message : "Unable to load status"));
  useEffect(() => { refresh(); }, []);
  useEffect(() => { if (sync.state !== "running") return undefined; const timer = window.setInterval(refresh, 3000); return () => window.clearInterval(timer); }, [sync.state]);
  const startSync = () => { setError(""); adminApi.syncMovies(1).then(refresh).catch((e) => setError(e instanceof Error ? e.message : "Movie sync failed")); };
  return <div className="min-h-screen p-6 md:p-8"><div className="mb-8"><h1 className="text-3xl font-black text-white font-['Outfit']">System Operations</h1><p className="text-sm text-[var(--muted-foreground)] mt-1">Live catalog synchronization and search-index status</p></div>
    <div className="glass rounded-xl p-6 border border-[var(--border)]"><div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="text-sm font-semibold text-white">Movie catalog automation</h2><p className="text-xs text-[var(--muted-foreground)] mt-1">Discover movies and rebuild the content index in the background.</p></div><button onClick={startSync} disabled={sync.state === "running"} className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-sm font-semibold text-white">{sync.state === "running" ? "Sync in progress..." : "Sync movies now"}</button></div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-5">{[["Status", sync.state], ["Discovered", sync.discovered ?? "—"], ["Added", sync.added ?? "—"], ["Updated", sync.updated ?? "—"], ["Indexed", sync.movies ?? "—"]].map(([label, value]) => <div key={label} className="rounded-lg bg-white/5 p-3"><p className="text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">{label}</p><p className="text-sm font-semibold text-white mt-1">{value}</p></div>)}</div>
      {sync.state === "failed" && <p className="text-xs text-red-400 mt-4">Index rebuild failed: {sync.error_type || "unknown error"}</p>}{error && <p className="text-xs text-red-400 mt-4">{error}</p>}{sync.completed_at && <p className="text-xs text-[var(--muted-foreground)] mt-4">Last completed: {new Date(sync.completed_at).toLocaleString()}</p>}
    </div><div className="glass rounded-xl p-6 border border-[var(--border)] mt-6"><h2 className="text-sm font-semibold text-white">Observability</h2><p className="text-sm text-[var(--muted-foreground)] mt-2">Request IDs, latency, failures, and structured logs are recorded by the backend. A persistent log viewer will be added when logs are stored in an operational event table or external log service.</p></div>
  </div>;
}
