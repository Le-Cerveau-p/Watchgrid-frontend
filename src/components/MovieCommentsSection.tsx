import { useEffect, useState } from "react";
import type { Movie } from "../data/movies";
import { reviewApi } from "../api/client";
import { useAuth } from "../context/AuthContext";
export default function MovieCommentsSection({ movie }: { movie: Movie }) { const { user } = useAuth(); const [reviews, setReviews] = useState<any[]>([]); const [comment, setComment] = useState(""); const [error, setError] = useState("");
  const load = () => reviewApi.list(movie.id).then(setReviews).catch(() => setReviews([]));
  useEffect(() => { void load(); }, [movie.id]);
  const submit = async (e: React.FormEvent) => { e.preventDefault(); if (!user) { setError("Sign in to leave a review."); return; } if (!comment.trim()) return; await reviewApi.create(movie.id, comment.trim()); setComment(""); load(); };
  return <section className="max-w-[1440px] mx-auto px-4 md:px-8 pb-20"><div className="glass rounded-2xl border border-[var(--border)] p-5"><h2 className="text-xl font-bold text-white mb-4">Reviews ({reviews.length})</h2><form onSubmit={submit} className="flex gap-3 mb-6"><textarea value={comment} onChange={e => setComment(e.target.value)} placeholder={user ? "Share your thoughts..." : "Sign in to write a review"} className="flex-1 bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white" /><button className="self-end px-4 py-2 rounded-xl bg-[#7c3aed] text-white text-sm">Post</button></form>{error && <p className="text-sm text-red-300 mb-3">{error}</p>}<div className="space-y-3">{reviews.map(r => <article key={r.id} className="border-t border-[var(--border)] pt-3"><p className="text-sm text-white">{r.comment}</p><p className="text-xs text-[var(--muted-foreground)] mt-1">{r.created_at ? new Date(r.created_at).toLocaleString() : ""}</p></article>)}</div></div></section>;
}
