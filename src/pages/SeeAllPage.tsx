import { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router";
import { MOVIES, GENRES } from "../data/movies";
import MovieCard from "../components/MovieCard";
import WatchedModal from "../components/WatchedModal";
import { useToast } from "../components/Toast";
import type { Movie } from "../data/movies";

const SECTION_TITLES: Record<string, string> = {
  "because-liked": "Because You Liked Inception",
  "others-liked": "Others Also Liked",
  recommended: "Recommended For You",
  trending: "Trending Now",
  recent: "Recently Added",
};

export default function SeeAllPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("Rating");
  const [watchedModal, setWatchedModal] = useState<Movie | null>(null);

  const title = SECTION_TITLES[slug || ""] || `Movies — ${slug}`;

  const movies = useMemo(() => {
    let list = [...MOVIES];
    if (search) list = list.filter((m) => m.title.toLowerCase().includes(search.toLowerCase()));
    if (genre) list = list.filter((m) => m.genres.includes(genre));
    if (sort === "Rating") list.sort((a, b) => b.rating - a.rating);
    else if (sort === "Year") list.sort((a, b) => b.year - a.year);
    return list;
  }, [search, genre, sort]);

  return (
    <div className="min-h-screen pt-24 pb-16 max-w-[1440px] mx-auto px-4 md:px-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-white transition-colors mb-4">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" /></svg>
        Back
      </button>
      <h1 className="text-3xl font-bold text-white font-['Outfit'] mb-6">{title}</h1>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Filter results..." className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all" />
        </div>
        <select value={genre} onChange={(e) => setGenre(e.target.value)} className="bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#7c3aed] transition-all">
          <option value="">All Genres</option>
          {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#7c3aed] transition-all">
          <option value="Rating">Sort: Rating</option>
          <option value="Year">Sort: Year</option>
        </select>
      </div>

      <p className="text-sm text-[var(--muted-foreground)] mb-4"><span className="text-white font-semibold">{movies.length}</span> movies</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} size="sm" onWatched={setWatchedModal} />
        ))}
      </div>

      {watchedModal && (
        <WatchedModal
          movie={watchedModal}
          onClose={() => setWatchedModal(null)}
          onComplete={() => {
            showToast(`${watchedModal.title} added to your watched movies.`);
            setWatchedModal(null);
          }}
        />
      )}
    </div>
  );
}
