import { useState } from "react";
import { useNavigate } from "react-router";
import type { Movie } from "../data/movies";

interface MovieCardProps {
  movie: Movie;
  onWatched?: (movie: Movie) => void;
  showReason?: string;
  size?: "sm" | "md" | "lg";
}

export default function MovieCard({ movie, onWatched, showReason, size = "md" }: MovieCardProps) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  const sizeClasses = {
    sm: "w-36 md:w-40",
    md: "w-40 md:w-48",
    lg: "w-44 md:w-56",
  };

  const posterHeight = {
    sm: "h-52 md:h-60",
    md: "h-60 md:h-72",
    lg: "h-64 md:h-80",
  };

  return (
    <div
      className={`${sizeClasses[size]} shrink-0 cursor-pointer group`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <div className={`relative ${posterHeight[size]} rounded-xl overflow-hidden bg-[#1a1a2e]`}>
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Watched badge */}
        {movie.watched && (
          <div className="absolute top-2 left-2 bg-[#7c3aed]/90 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
            Watched
          </div>
        )}
        {movie.inList && !movie.watched && (
          <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-full border border-white/20">
            My List
          </div>
        )}

        {/* Rating badge */}
        <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/70 backdrop-blur-sm rounded-full px-2 py-0.5">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="#f59e0b">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <span className="text-[10px] text-white font-semibold">{movie.rating.toFixed(1)}</span>
        </div>

        {/* Hover overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex flex-col justify-end p-3 transition-opacity duration-200 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); navigate(`/movie/${movie.id}`); }}
              className="flex-1 py-1.5 rounded-lg bg-[#7c3aed] text-white text-xs font-semibold hover:bg-[#6d28d9] transition-colors"
            >
              View
            </button>
            {onWatched && !movie.watched && (
              <button
                onClick={(e) => { e.stopPropagation(); onWatched(movie); }}
                className="flex-1 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
              >
                + Watched
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-2 px-0.5">
        <p className="text-sm font-semibold text-white truncate font-['Outfit']">{movie.title}</p>
        <div className="flex items-center justify-between mt-0.5">
          <span className="text-xs text-[var(--muted-foreground)]">{movie.year}</span>
          <div className="flex gap-1">
            {movie.genres.slice(0, 1).map((g) => (
              <span key={g} className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#7c3aed]/15 text-[#a855f7] border border-[#7c3aed]/20">
                {g}
              </span>
            ))}
          </div>
        </div>
        {showReason && (
          <p className="text-[10px] text-[var(--muted-foreground)] mt-1 italic truncate">{showReason}</p>
        )}
      </div>
    </div>
  );
}

export function MovieCardSkeleton({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = { sm: "w-36 md:w-40", md: "w-40 md:w-48", lg: "w-44 md:w-56" };
  const posterHeight = { sm: "h-52 md:h-60", md: "h-60 md:h-72", lg: "h-64 md:h-80" };
  return (
    <div className={`${sizeClasses[size]} shrink-0`}>
      <div className={`skeleton rounded-xl ${posterHeight[size]}`} />
      <div className="mt-2 space-y-1.5">
        <div className="skeleton h-4 rounded w-3/4" />
        <div className="skeleton h-3 rounded w-1/2" />
      </div>
    </div>
  );
}
