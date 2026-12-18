import { useEffect, useState } from "react";
import { adminApi, type AdminUser } from "../api/client";

const STATUS_CLASSES: Record<string, string> = {
  Active: "text-green-400 bg-green-400/10 border-green-400/30",
  Inactive: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  Suspended: "text-red-400 bg-red-400/10 border-red-400/30",
};

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  useEffect(() => { adminApi.users().then(setUsers).catch(() => setUsers([])); }, []);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = users.filter((u) => {
    const matchQ = `${u.display_name} ${u.username}`.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchF = filter === "All" || (u.is_active ? "Active" : "Inactive") === filter;
    return matchQ && matchF;
  });

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-black text-white font-['Outfit']">Users</h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">{users.length} total users</p>
        </div>
        <button className="px-4 py-2 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors">
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all" />
        </div>
        {["All", "Active", "Inactive", "Suspended"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === f ? "bg-[#7c3aed] text-white" : "border border-[var(--border)] text-[var(--muted-foreground)] hover:text-white hover:border-[#7c3aed]/40"}`}>
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="glass rounded-xl border border-[var(--border)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border)]">
                {["User", "Email", "Joined", "Watched", "Last Active", "Status", "Actions"].map((col) => (
                  <th key={col} className="text-left px-4 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id} className="border-b border-[var(--border)] hover:bg-white/3 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <img src={user.avatar_url || "https://ui-avatars.com/api/?name=User"} alt={user.display_name} className="w-8 h-8 rounded-full object-cover" />
                      <span className="text-sm text-white font-medium whitespace-nowrap">{user.display_name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[var(--muted-foreground)] whitespace-nowrap">{user.email}</td>
                  <td className="px-4 py-3 text-sm text-[var(--muted-foreground)] whitespace-nowrap">{new Date(user.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-sm text-white font-mono">{user.watched_count}</td>
                  <td className="px-4 py-3 text-sm text-[var(--muted-foreground)] whitespace-nowrap">{new Date(user.updated_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_CLASSES[user.is_active ? "Active" : "Inactive"]}`}>
                      {user.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="text-xs text-[var(--muted-foreground)] hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/5">View</button>
                      {user.is_active ? (
                        <button onClick={() => adminApi.updateUser(user.id, { is_active: false }).then(() => adminApi.users()).then(setUsers)} className="text-xs text-yellow-400 hover:text-yellow-300 transition-colors px-2 py-1 rounded-lg hover:bg-yellow-400/5">Disable</button>
                      ) : (
                        <button onClick={() => adminApi.updateUser(user.id, { is_active: true }).then(() => adminApi.users()).then(setUsers)} className="text-xs text-green-400 hover:text-green-300 transition-colors px-2 py-1 rounded-lg hover:bg-green-400/5">Enable</button>
                      )}
                      <button onClick={() => { if (window.confirm("Delete this user?")) adminApi.deleteUser(user.id).then(() => adminApi.users()).then(setUsers); }} className="text-xs text-red-400 hover:text-red-300 transition-colors px-2 py-1 rounded-lg hover:bg-red-400/5">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--border)]">
          <p className="text-xs text-[var(--muted-foreground)]">Showing {filtered.length} of {users.length} users</p>
          <div className="flex gap-1">
            {[1, 2, 3].map((p) => (
              <button key={p} onClick={() => setPage(p)} className={`w-7 h-7 rounded-lg text-xs font-semibold transition-all ${page === p ? "bg-[#7c3aed] text-white" : "text-[var(--muted-foreground)] hover:text-white hover:bg-white/5"}`}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
