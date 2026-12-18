import type { Movie } from "../data/movies";

export type ApiUser = {
  id: number;
  email: string;
  username: string;
  display_name: string;
  avatar_url?: string | null;
  is_admin: boolean;
};

export type ApiMovie = {
  id: number;
  title: string;
  overview?: string | null;
  release_year?: number | null;
  release_date?: string | null;
  vote_average?: number | null;
  rating?: number | null;
  runtime?: number | null;
  director?: string | null;
  writer?: string[] | null;
  writers?: string[] | null;
  cast?: string[] | null;
  genres?: string[] | null;
  poster_path?: string | null;
  backdrop_path?: string | null;
  imdb_id?: string | null;
  production_company?: string | null;
  watched?: boolean;
  liked?: string | null;
  in_list?: boolean;
};

export type ApiNotification = {
  id: number;
  type: string;
  title: string;
  message: string;
  link?: string | null;
  movie_id?: number | null;
  request_id?: number | null;
  read: boolean;
  read_at?: string | null;
  created_at: string;
};

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const FALLBACK_POSTER = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop&auto=format";
const FALLBACK_BACKDROP = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&h=900&fit=crop&auto=format";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

function imageUrl(path: string | null | undefined, size: "w500" | "w1280", fallback: string) {
  if (!path) return fallback;
  if (/^https?:\/\//i.test(path)) return path;
  return `${TMDB_IMAGE_BASE}/${size}/${path.replace(/^\/+/, "")}`;
}

export function toMovie(movie: ApiMovie): Movie {
  return {
    id: String(movie.id), title: movie.title, year: movie.release_year || 0,
    rating: movie.vote_average ?? movie.rating ?? 0, genres: movie.genres || [],
    director: movie.director || "Unknown", writers: movie.writer || movie.writers || [],
    cast: movie.cast || [], runtime: movie.runtime || 0, overview: movie.overview || "",
    language: "", poster: imageUrl(movie.poster_path, "w500", FALLBACK_POSTER),
    // Use the movie poster as the hero fallback when no backdrop was supplied.
    backdrop: imageUrl(movie.backdrop_path || movie.poster_path, "w1280", FALLBACK_BACKDROP), imdbId: movie.imdb_id || undefined,
    productionCompany: movie.production_company || undefined, releaseDate: movie.release_date || "",
    watched: movie.watched, liked: (movie.liked || undefined) as Movie["liked"], inList: movie.in_list,
  };
}

function token() { return localStorage.getItem("watchgrid.access_token"); }

function formatApiError(detail: unknown) {
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) {
    return detail.map(item => {
      if (item && typeof item === "object") {
        const value = item as { loc?: unknown[]; msg?: string };
        const field = value.loc?.filter(part => part !== "body").join(".");
        return field ? `${field}: ${value.msg || "Invalid value"}` : (value.msg || "Invalid value");
      }
      return String(item);
    }).join("; ");
  }
  if (detail && typeof detail === "object") return JSON.stringify(detail);
  return "Request failed";
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  const accessToken = token();
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
  const response = await fetch(`${API_URL}${path}`, { ...init, headers });
  if (response.status === 204) return undefined as T;
  const payload = await response.json().catch(() => null);
  if (!response.ok) throw new Error(formatApiError(payload?.detail) || `Request failed (${response.status})`);
  return payload as T;
}

export const movieApi = {
  filters: () => api<{ genres: string[]; languages: string[] }>("/api/movies/filters"),
  list: (params = "") => api<{ items: ApiMovie[]; total: number }>(`/api/movies${params}`),
  get: (id: string) => api<ApiMovie>(`/api/movies/${id}`),
  similar: (id: string) => api<ApiMovie[]>(`/api/movies/${id}/similar`),
  alsoLiked: (id: string) => api<ApiMovie[]>(`/api/movies/${id}/also-liked`),
  interact: async (id: string, body: { watched?: boolean; liked?: string; rating?: number; in_list?: boolean; recommend_similar?: boolean }) => {
    if (body.watched) return api(`/api/movies/${id}/watched`, { method: "POST", body: JSON.stringify(body) });
    if (body.in_list !== undefined) return api(`/api/movies/${id}/${body.in_list ? "list" : "list"}`, { method: body.in_list ? "POST" : "DELETE", body: body.in_list ? JSON.stringify(body) : undefined });
    return api(`/api/movies/${id}/watched`, { method: "POST", body: JSON.stringify(body) });
  },
  search: (path: string) => api<{ items: ApiMovie[]; total: number }>(path),
};

export const suggestionApi = {
  search: (kind: "director" | "cast", query: string) => api<{ items: string[] }>(`/api/search/suggestions?kind=${kind}&q=${encodeURIComponent(query)}&limit=30`),
};

export const userApi = {
  me: () => api<ApiUser>("/api/auth/me"),
  interactions: () => api<Array<{ movie: ApiMovie; watched: boolean; liked?: string | null; in_list: boolean }>>("/api/users/me/interactions"),
  list: () => api<ApiMovie[]>("/api/users/me/list"),
};

export const notificationApi = {
  list: () => api<{ items: ApiNotification[]; unread_count: number }>("/api/notifications?limit=30"),
  markRead: (id: number) => api<ApiNotification>(`/api/notifications/${id}/read`, { method: "PATCH" }),
  markAllRead: () => api<{ detail: string }>("/api/notifications/read-all", { method: "POST" }),
};

export const reviewApi = {
  list: (movieId: string) => api<any[]>(`/api/movies/${movieId}/reviews`),
  create: (movieId: string, comment: string) => api(`/api/movies/${movieId}/reviews`, { method: "POST", body: JSON.stringify({ comment }) }),
  update: (id: string, comment: string) => api(`/api/reviews/${id}`, { method: "PUT", body: JSON.stringify({ comment }) }),
  remove: (id: string) => api(`/api/reviews/${id}`, { method: "DELETE" }),
};

export const recommendationApi = {
  home: (limit = 20) => api<{ items: Array<{ movie: ApiMovie }> }>(`/api/recommendations/home?limit=${limit}`),
};

export const requestApi = {
  create: (body: object) => api("/api/movie-requests", { method: "POST", body: JSON.stringify(body) }),
  mine: () => api<any[]>("/api/movie-requests/me"),
};

export type MovieSyncStatus = {
  state: "idle" | "running" | "completed" | "failed" | "already_running" | string;
  started_at?: string;
  completed_at?: string;
  discovered?: number;
  added?: number;
  updated?: number;
  skipped?: number;
  movies?: number;
  dimensions?: number;
  error_type?: string;
};

export type AdminStats = { users: number; active_users: number; movies: number; requests: number; comments: number; searches: number; recommendation_events: number };
export type AdminUser = ApiUser & { created_at: string; updated_at: string; is_active: boolean; watched_count: number; liked_count: number };
export type AdminMovieRequest = { id: number; user_id: string; title: string; release_year?: number | null; director?: string | null; reason?: string | null; status: string; admin_note?: string | null; created_at: string; updated_at: string };
export type AdminActivity = { timestamp: string; user: string; action: string; target: string | number };

export const adminApi = {
  stats: () => api<AdminStats>("/api/admin/stats"),
  users: () => api<AdminUser[]>("/api/admin/users"),
  updateUser: (id: string, body: { is_active?: boolean; is_admin?: boolean }) => api(`/api/admin/users/${id}?${new URLSearchParams(body as Record<string, string>)}`, { method: "PATCH" }),
  deleteUser: (id: string) => api(`/api/admin/users/${id}`, { method: "DELETE" }),
  movies: () => api<ApiMovie[]>("/api/admin/movies"),
  createMovie: (body: Partial<ApiMovie>) => api<ApiMovie>("/api/admin/movies", { method: "POST", body: JSON.stringify(body) }),
  deleteMovie: (id: number) => api(`/api/admin/movies/${id}`, { method: "DELETE" }),
  requests: () => api<AdminMovieRequest[]>("/api/movie-requests"),
  updateRequest: (id: number, status: string) => api<AdminMovieRequest>(`/api/movie-requests/${id}?status_value=${encodeURIComponent(status)}`, { method: "PATCH" }),
  activity: () => api<AdminActivity[]>("/api/admin/activity"),
  syncMovies: (pages = 1) => api<{ discovered: number; added: number; updated: number; skipped: number; index_rebuild: string }>(`/api/admin/movies/sync?pages=${pages}`, { method: "POST" }),
  movieSyncStatus: () => api<MovieSyncStatus>("/api/admin/movies/sync/status"),
};
