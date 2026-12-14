import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import WatchedModal from "../components/WatchedModal";
import { movieApi, toMovie } from "../api/client";
import type { Movie } from "../data/movies";
export default function SearchPage() { const [query, setQuery] = useState(""); const [results, setResults] = useState<Movie[]>([]); const [watched, setWatched] = useState<Movie | null>(null);
  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      const q = query.trim();
      if (!q) { setResults([]); return; }
      movieApi.search(`/api/search/semantic?q=${encodeURIComponent(q)}&limit=60`)
        .then(r => { if (active) setResults(r.items.map(toMovie)); })
        .catch(() => movieApi.search(`/api/search/title?q=${encodeURIComponent(q)}&limit=60`)
          .then(r => { if (active) setResults(r.items.map(toMovie)); })
          .catch(() => { if (active) setResults([]); }));
    }, 2000);
    return () => { active = false; clearTimeout(timer); };
  }, [query]);
  const complete = async (liked: string, recommend: boolean) => { if (!watched) return; await movieApi.interact(watched.id, { watched: true, liked, recommend_similar: recommend }); setWatched(null); };
  return <div className="min-h-screen pt-24 pb-16 px-4 md:px-8 max-w-[1440px] mx-auto"><h1 className="text-3xl font-bold text-white font-['Outfit'] mb-6">Search Movies</h1><input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Describe a movie, mood, plot, or title..." className="w-full glass border border-[var(--border)] rounded-2xl px-5 py-4 text-white mb-8 focus:outline-none focus:border-[#7c3aed]" />{!query && <p className="text-[var(--muted-foreground)]">Try “space adventure”, “Christopher Nolan”, or a movie title.</p>}{query && <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">{results.map(m => <MovieCard key={m.id} movie={m} size="sm" onWatched={setWatched} />)}</div>}{watched && <WatchedModal movie={watched} onClose={() => setWatched(null)} onComplete={complete} />}</div>;
}
