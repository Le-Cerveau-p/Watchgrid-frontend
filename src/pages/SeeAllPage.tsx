import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import MovieCard from "../components/MovieCard";
import { movieApi, toMovie } from "../api/client";
import type { Movie } from "../data/movies";

const TITLES: Record<string, string> = { recommended: "Recommended For You", trending: "Trending Now", recent: "Recently Added", "others-liked": "Others Also Liked", "because-liked": "Because You Liked" };

export default function SeeAllPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("rating");
  const [error, setError] = useState("");
  useEffect(() => {
    const params = new URLSearchParams({ limit: "60", sort });
    if (search) params.set("q", search);
    movieApi.list(`?${params}`).then(result => setMovies(result.items.map(toMovie))).catch(e => setError(e instanceof Error ? e.message : "Unable to load movies"));
  }, [search, sort]);
  return <div className="min-h-screen pt-24 pb-16 max-w-[1440px] mx-auto px-4 md:px-8"><button onClick={() => navigate(-1)} className="text-sm text-[var(--muted-foreground)] mb-4">← Back</button><h1 className="text-3xl font-bold text-white font-['Outfit'] mb-6">{TITLES[slug || ""] || "Movies"}</h1><div className="flex gap-3 mb-6"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search catalogue..." className="flex-1 bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-white" /><select value={sort} onChange={e => setSort(e.target.value)} className="bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm text-white"><option value="rating">Highest rated</option><option value="year">Newest</option><option value="title">Title</option></select></div>{error && <p className="text-sm text-red-400 mb-4">{error}</p>}<p className="text-sm text-[var(--muted-foreground)] mb-4">{movies.length} movies</p><div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">{movies.map(movie => <MovieCard key={movie.id} movie={movie} size="sm" />)}</div></div>;
}
