import { useRef, useState } from "react";
import { Link } from "react-router";
import type { Movie } from "../data/movies";
import MovieCard, { MovieCardSkeleton } from "./MovieCard";

interface MovieCarouselProps {
  title: string;
  subtitle?: string;
  movies: Movie[];
  onWatched?: (movie: Movie) => void;
  seeAllLink?: string;
  loading?: boolean;
  reasons?: Record<string, string>;
}

export default function MovieCarousel({
  title,
  subtitle,
  movies,
  onWatched,
  seeAllLink,
  loading = false,
  reasons,
}: MovieCarouselProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (dir: "left" | "right") => {
    const el = rowRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.75;
    el.scrollBy({ left: dir === "right" ? amount : -amount, behavior: "smooth" });
  };

  const updateScroll = () => {
    const el = rowRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  return (
    <section className="py-6">
      {/* Header */}
      <div className="flex items-end justify-between mb-4 px-4 md:px-8 max-w-[1440px] mx-auto">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-white font-['Outfit']">{title}</h2>
          {subtitle && <p className="text-sm text-[var(--muted-foreground)] mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-3">
          {seeAllLink && (
            <Link
              to={seeAllLink}
              className="text-sm text-[#a855f7] hover:text-white transition-colors font-medium"
            >
              See All →
            </Link>
          )}
          <div className="flex gap-1">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)] hover:text-white hover:border-[#7c3aed]/40 disabled:opacity-30 transition-all"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)] hover:text-white hover:border-[#7c3aed]/40 disabled:opacity-30 transition-all"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll row */}
      <div
        ref={rowRef}
        onScroll={updateScroll}
        className="flex gap-4 overflow-x-auto scrollbar-hidden px-4 md:px-8 pb-2"
        style={{ scrollPaddingLeft: "2rem" }}
      >
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <MovieCardSkeleton key={i} />)
          : movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onWatched={onWatched}
                showReason={reasons?.[movie.id]}
              />
            ))}
        {/* Fade edge */}
        <div className="shrink-0 w-4" />
      </div>
    </section>
  );
}
