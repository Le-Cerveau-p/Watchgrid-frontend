import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import ProfileAvatar from "../components/ProfileAvatar";
import { toMovie, userApi } from "../api/client";
import type { Movie } from "../data/movies";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth(); const navigate = useNavigate();
  const [watched, setWatched] = useState<Movie[]>([]); const [list, setList] = useState<Movie[]>([]); const [error, setError] = useState(""); const [tab, setTab] = useState("Watched");
  useEffect(() => { Promise.all([userApi.interactions(), userApi.list()]).then(([interactions, saved]) => { setWatched(interactions.filter(item => item.watched).map(item => toMovie({ ...item.movie, watched: true, liked: item.liked }))); setList(saved.map(toMovie)); }).catch(e => setError(e instanceof Error ? e.message : "Unable to load your profile")); }, []);
  if (!user) return <div className="min-h-screen pt-24 p-8 text-white">Please sign in to view your profile.</div>;
  const movies = tab === "Watched" ? watched : list;
  return <div className="min-h-screen pt-24 pb-16 max-w-[1200px] mx-auto px-4 md:px-8"><div className="glass rounded-2xl p-6 border border-[var(--border)] mb-8 flex items-center gap-5"><ProfileAvatar name={user.display_name} size="xl" /><div><h1 className="text-2xl font-bold text-white font-['Outfit']">{user.display_name}</h1><p className="text-sm text-[var(--muted-foreground)]">@{user.username} · {user.email}</p><p className="text-xs text-[var(--muted-foreground)] mt-2">{watched.length} watched · {list.length} saved</p></div></div><div className="flex gap-2 mb-6"><button onClick={() => setTab("Watched")} className={`px-4 py-2 rounded-xl text-sm ${tab === "Watched" ? "bg-[#7c3aed] text-white" : "border border-[var(--border)] text-[var(--muted-foreground)]"}`}>Watched</button><button onClick={() => setTab("List")} className={`px-4 py-2 rounded-xl text-sm ${tab === "List" ? "bg-[#7c3aed] text-white" : "border border-[var(--border)] text-[var(--muted-foreground)]"}`}>My List</button></div>{error && <p className="text-sm text-red-400 mb-4">{error}</p>}{movies.length === 0 ? <p className="text-sm text-[var(--muted-foreground)]">No movies here yet.</p> : <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">{movies.map(movie => <button key={movie.id} onClick={() => navigate(`/movie/${movie.id}`)} className="text-left"><img src={movie.poster} alt={movie.title} className="w-full aspect-[2/3] object-cover rounded-xl" /><p className="text-sm text-white mt-2 truncate">{movie.title}</p></button>)}</div>}</div>;
}
