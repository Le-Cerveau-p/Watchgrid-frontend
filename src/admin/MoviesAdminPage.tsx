import { useState } from "react";
import { MOVIES } from "../data/movies";

export default function MoviesAdminPage() {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  const filtered = MOVIES.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase()) || m.director.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-black text-white font-['Outfit']">Movies</h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">{MOVIES.length} movies in catalogue</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
          Add Movie
        </button>
      </div>

      <div className="relative mb-6 max-w-sm">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search movies..." className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all" />
      </div>

      <div className="glass rounded-xl border border-[var(--border)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border)]">
                {["Poster", "Title", "Director", "Year", "Rating", "Date Added", "Actions"].map((col) => (
                  <th key={col} className="text-left px-4 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider whitespace-nowrap">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((movie) => (
                <tr key={movie.id} className="border-b border-[var(--border)] hover:bg-white/3 transition-colors">
                  <td className="px-4 py-3">
                    <img src={movie.poster} alt={movie.title} className="w-8 h-12 object-cover rounded-lg" />
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-white font-medium whitespace-nowrap">{movie.title}</p>
                    <div className="flex gap-1 mt-0.5">
                      {movie.genres.slice(0, 2).map((g) => (
                        <span key={g} className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#7c3aed]/15 text-[#a855f7]">{g}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[var(--muted-foreground)] whitespace-nowrap">{movie.director}</td>
                  <td className="px-4 py-3 text-sm text-white font-mono">{movie.year}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                      <span className="text-sm text-white font-mono">{movie.rating}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[var(--muted-foreground)] whitespace-nowrap">{movie.releaseDate}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="text-xs text-[var(--muted-foreground)] hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/5">Edit</button>
                      <button className="text-xs text-[var(--muted-foreground)] hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/5">Stats</button>
                      <button className="text-xs text-red-400 hover:text-red-300 transition-colors px-2 py-1 rounded-lg hover:bg-red-400/5">Remove</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Movie Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowAdd(false)} />
          <div className="relative glass rounded-2xl p-6 w-full max-w-md border border-[var(--border)]">
            <h3 className="text-lg font-bold text-white font-['Outfit'] mb-4">Add New Movie</h3>
            <div className="space-y-3">
              {["Title", "Director", "Release Year", "IMDb ID"].map((f) => (
                <div key={f}>
                  <label className="block text-xs font-medium text-[var(--muted-foreground)] mb-1">{f}</label>
                  <input placeholder={`Enter ${f.toLowerCase()}`} className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-3 py-2.5 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all" />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-xl border border-[var(--border)] text-sm text-[var(--muted-foreground)] hover:text-white">Cancel</button>
              <button className="flex-1 py-2.5 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors">Add Movie</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
