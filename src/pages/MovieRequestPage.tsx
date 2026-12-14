import { useState } from "react";
import type { FormEvent } from "react";
import { requestApi } from "../api/client";
import { useToast } from "../components/Toast";

const STATUS_COLORS: Record<string, string> = {
  Pending: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  "Under Review": "text-blue-400 bg-blue-400/10 border-blue-400/30",
  Added: "text-green-400 bg-green-400/10 border-green-400/30",
  Rejected: "text-red-400 bg-red-400/10 border-red-400/30",
};

export default function MovieRequestPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ title: "", year: "", link: "", director: "", reason: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try { await requestApi.create({ title: form.title, release_year: Number(form.year), external_url: form.link || undefined, director: form.director || undefined, reason: form.reason || undefined }); setSubmitted(true); } catch (error) { showToast(error instanceof Error ? error.message : "Request failed", "error"); return; }
    setForm({ title: "", year: "", link: "", director: "", reason: "" });
    showToast("Thanks! Your request has been sent to the MovieRec team.");
  };

  return (
    <div className="min-h-screen pt-24 pb-16 max-w-[1440px] mx-auto px-4 md:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white font-['Outfit'] mb-2">Can't find a movie?</h1>
          <p className="text-[var(--muted-foreground)]">Request a movie and the MovieRec team will review it.</p>
        </div>

        {submitted && (
          <div className="glass border border-green-500/30 rounded-xl p-4 mb-6 flex items-center gap-3">
            <svg width="20" height="20" fill="none" stroke="#4ade80" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" /></svg>
            <p className="text-green-400 text-sm font-medium">Thanks! Your request has been sent to the MovieRec team.</p>
          </div>
        )}

        <div className="glass rounded-2xl p-6 border border-[var(--border)] mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">Movie Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. The Prestige"
                  className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">Release Year *</label>
                <input
                  required
                  type="number"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                  placeholder="e.g. 2006"
                  className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">IMDb / TMDB Link (optional)</label>
              <input
                value={form.link}
                onChange={(e) => setForm({ ...form, link: e.target.value })}
                placeholder="https://www.imdb.com/title/..."
                className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">Director (optional)</label>
              <input
                value={form.director}
                onChange={(e) => setForm({ ...form, director: e.target.value })}
                placeholder="e.g. Christopher Nolan"
                className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">Why do you want this movie? (optional)</label>
              <textarea
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                placeholder="Tell us why this movie would be a great addition..."
                rows={3}
                className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all resize-none"
              />
            </div>
            <button type="submit" className="w-full py-3 rounded-xl bg-[#7c3aed] text-white font-semibold hover:bg-[#6d28d9] transition-colors glow-purple">
              Submit Movie Request
            </button>
          </form>
        </div>

        {/* Previous requests */}
        <h2 className="text-xl font-bold text-white font-['Outfit'] mb-4">Your Requests</h2>
        <div className="space-y-3">
          {MOVIE_REQUESTS.map((req) => (
            <div key={req.id} className="glass rounded-xl p-4 border border-[var(--border)] flex items-center justify-between gap-4">
              <div>
                <p className="text-white font-semibold">{req.title}</p>
                <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{req.year} · {req.director} · Submitted {req.date}</p>
              </div>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full border shrink-0 ${STATUS_COLORS[req.status] || "text-[var(--muted-foreground)] bg-[var(--muted)]"}`}>
                {req.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
