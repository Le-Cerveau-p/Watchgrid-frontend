import { useEffect, useState } from "react";
import { Link } from "react-router";
import MovieCarousel from "../components/MovieCarousel";
import MovieCard from "../components/MovieCard";
import WatchedModal from "../components/WatchedModal";
import { movieApi, recommendationApi, toMovie } from "../api/client";
import { useAuth } from "../context/AuthContext";
import type { Movie } from "../data/movies";

function uniqueMovies(...groups: Movie[][]) {
  const seen = new Set<string>();
  return groups.flat().filter(movie => {
    if (seen.has(movie.id)) return false;
    seen.add(movie.id);
    return true;
  });
}

function buildHeroQueue(recommendations: Movie[], latest: Movie[], highestRated: Movie[]) {
  const queue: Movie[] = [];
  const sources = recommendations.length ? [recommendations, latest, highestRated] : [latest, highestRated];
  let offset = 0;
  while (queue.length < 10 && sources.some(source => source.length > 0)) {
    for (const source of sources) {
      const movie = source[offset];
      if (movie && !queue.some(item => item.id === movie.id)) queue.push(movie);
      if (queue.length >= 10) break;
    }
    offset += 1;
  }
  return queue;
}

export default function HomePage() {
  const { user } = useAuth();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [heroMovies, setHeroMovies] = useState<Movie[]>([]);
  const [heroIndex, setHeroIndex] = useState(0);
  const [watched, setWatched] = useState<Movie | null>(null);

  useEffect(() => {
    let active = true;
    setHeroIndex(0);

    const latestRequest = movieApi.list("?limit=10&sort=year");
    const highestRatedRequest = movieApi.list("?limit=10&sort=rating");
    const recommendationRequest = user ? recommendationApi.home(20) : Promise.resolve({ items: [] });

    Promise.all([latestRequest, highestRatedRequest, recommendationRequest])
      .then(([latestResult, ratingResult, recommendationResult]) => {
        if (!active) return;
        const latest = latestResult.items.map(toMovie);
        const highestRated = ratingResult.items.map(toMovie);
        const recommendations = recommendationResult.items.map(item => toMovie(item.movie));
        const hero = buildHeroQueue(recommendations, latest, highestRated);
        setHeroMovies(hero);
        setMovies(uniqueMovies(recommendations, highestRated, latest));
      })
      .catch(() => {
        if (!active) return;
        movieApi.list("?limit=30&sort=rating").then(result => {
          if (!active) return;
          const fallback = result.items.map(toMovie);
          setHeroMovies(fallback.slice(0, 10));
          setMovies(fallback);
        }).catch(() => {
          if (active) {
            setHeroMovies([]);
            setMovies([]);
          }
        });
      });

    return () => { active = false; };
  }, [user]);

  useEffect(() => {
    if (heroMovies.length < 2) return;
    const timer = window.setInterval(() => setHeroIndex(index => (index + 1) % heroMovies.length), 6500);
    return () => window.clearInterval(timer);
  }, [heroMovies]);

  const complete = async (liked: string, recommend: boolean) => {
    if (!watched) return;
    if (user) await movieApi.interact(watched.id, { watched: true, liked, recommend_similar: recommend });
    setWatched(null);
  };

  const featured = heroMovies[heroIndex];
  const showPrevious = () => setHeroIndex(index => (index - 1 + heroMovies.length) % heroMovies.length);
  const showNext = () => setHeroIndex(index => (index + 1) % heroMovies.length);
  const previousMovie = heroMovies.length > 1 ? heroMovies[(heroIndex - 1 + heroMovies.length) % heroMovies.length] : undefined;
  const nextMovie = heroMovies.length > 1 ? heroMovies[(heroIndex + 1) % heroMovies.length] : undefined;

  return <div className="min-h-screen">
    {featured && <section className="hero-carousel">
      <div className="hero-carousel__viewport">
          {previousMovie && <img
            src={previousMovie.backdrop || previousMovie.poster}
            alt=""
            aria-hidden="true"
            loading="eager"
            className="hero-carousel__slide hero-carousel__slide--previous"
            onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = previousMovie.poster; }}
          />}
          <img
            src={featured.backdrop || featured.poster}
            alt=""
            aria-hidden="true"
            loading="eager"
            className="hero-carousel__slide hero-carousel__slide--active"
            onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = featured.poster; }}
          />
          {nextMovie && <img
            src={nextMovie.backdrop || nextMovie.poster}
            alt=""
            aria-hidden="true"
            loading="eager"
            className="hero-carousel__slide hero-carousel__slide--next"
            onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = nextMovie.poster; }}
          />}
      </div>
      <div className="hero-carousel__side-overlay" />
      <div className="hero-carousel__bottom-overlay" />
      <div className="hero-carousel__content">
        <p className="text-[#c084fc] text-sm font-semibold uppercase tracking-widest mb-3">{user ? "Recommended for you" : "Latest and highest rated"}</p>
        <h1 className="text-4xl md:text-7xl font-black leading-[0.95] text-white font-['Outfit'] mb-4 line-clamp-2">{featured.title}</h1>
        <p className="max-w-xl text-white/80 mb-6 line-clamp-2">{featured.overview}</p>
        <div className="flex gap-3 items-center">
          <Link to={`/movie/${featured.id}`} className="px-5 py-3 rounded-xl bg-[#7c3aed] text-white font-semibold">View movie</Link>
          {user && <button onClick={() => setWatched(featured)} className="px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white">Mark watched</button>}
        </div>
      </div>
      <div className="hero-carousel__controls">
          <button onClick={showPrevious} aria-label="Previous slide" className="w-9 h-9 rounded-full border border-white/25 bg-black/20 text-white flex items-center justify-center hover:bg-white/15 transition-colors"><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" /></svg></button>
          <div className="flex items-center gap-2" aria-label="Hero slides">
          {heroMovies.map((movie, index) => <button key={movie.id} onClick={() => setHeroIndex(index)} aria-label={`Show ${movie.title}`} className={`h-1.5 rounded-full transition-all ${index === heroIndex ? "w-8 bg-[#a855f7]" : "w-2 bg-white/40 hover:bg-white/70"}`} />)}
          </div>
          <button onClick={showNext} aria-label="Next slide" className="w-9 h-9 rounded-full border border-white/25 bg-black/20 text-white flex items-center justify-center hover:bg-white/15 transition-colors"><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg></button>
      </div>
    </section>}
    <div className="bg-[var(--background)] py-8">
      <MovieCarousel title={user ? "Your recommendations" : "Popular movies"} movies={movies.slice(0, 12)} onWatched={user ? setWatched : undefined} seeAllLink="/discover" />
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-4">{movies.slice(12, 16).map(movie => <MovieCard key={movie.id} movie={movie} size="sm" onWatched={user ? setWatched : undefined} />)}</div>
    </div>
    {watched && <WatchedModal movie={watched} onClose={() => setWatched(null)} onComplete={complete} />}
  </div>;
}
