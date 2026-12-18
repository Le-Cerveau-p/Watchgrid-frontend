import { useEffect, useState } from "react";
import { adminApi, type ApiMovie } from "../api/client";

export default function MoviesAdminPage() {
  const [movies, setMovies] = useState<ApiMovie[]>([]);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const load = () => adminApi.movies().then(setMovies).catch((e) => setError(e instanceof Error ? e.message : "Unable to load movies"));
  useEffect(() => { load(); }, []);
  const addMovie = async () => { if (!title.trim()) return; try { await adminApi.createMovie({ title: title.trim(), genres: [] }); setTitle(""); await load(); } catch (e) { setError(e instanceof Error ? e.message : "Unable to add movie"); } };
  const removeMovie = async (id: number) => { if (!window.confirm("Remove this movie from the catalogue?")) return; await adminApi.deleteMovie(id); await load(); };
  const filtered = movies.filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase()));
  return <div className="min-h-screen p-6 md:p-8">
    <div className="flex items-center justify-between mb-8 flex-wrap gap-4"><div><h1 className="text-3xl font-black text-white font-['Outfit']">Movies</h1><p className="text-sm text-[var(--muted-foreground)] mt-1">{movies.length} movies in catalogue</p></div><div className="flex gap-2"><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Movie title" className="bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm text-white" /><button onClick={addMovie} className="px-4 py-2 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold">Add Movie</button></div></div>
    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search movies..." className="w-full max-w-sm mb-6 bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-white" />
    {error && <p className="text-sm text-red-400 mb-4">{error}</p>}
    <div className="glass rounded-xl border border-[var(--border)] overflow-hidden"><div className="overflow-x-auto"><table className="w-full"><thead><tr className="border-b border-[var(--border)]">{["Title", "Year", "Rating", "Provider ID", "Actions"].map((col) => <th key={col} className="text-left px-4 py-3 text-xs font-semibold text-[var(--muted-foreground)] uppercase">{col}</th>)}</tr></thead><tbody>{filtered.map((movie) => <tr key={movie.id} className="border-b border-[var(--border)]"><td className="px-4 py-3 text-sm text-white">{movie.title}</td><td className="px-4 py-3 text-sm text-[var(--muted-foreground)]">{movie.release_year || "—"}</td><td className="px-4 py-3 text-sm text-white">{movie.vote_average ?? movie.rating ?? "—"}</td><td className="px-4 py-3 text-sm text-[var(--muted-foreground)]">{movie.tmdb_id || "—"}</td><td className="px-4 py-3"><button onClick={() => removeMovie(movie.id)} className="text-xs text-red-400 hover:text-red-300">Remove</button></td></tr>)}</tbody></table></div></div>
  </div>;
}
