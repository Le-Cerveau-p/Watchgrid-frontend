import { useState } from "react";
import type { Movie } from "../data/movies";

interface WatchedModalProps {
  movie: Movie;
  onClose: () => void;
  onComplete: (liked: string, recommend: boolean) => void;
}

type Step = "confirm" | "rate" | "recommend";

const RATINGS = [
  { value: "loved", emoji: "👍", label: "Loved it" },
  { value: "liked", emoji: "🙂", label: "Liked it" },
  { value: "okay", emoji: "😐", label: "It was okay" },
  { value: "disliked", emoji: "👎", label: "Didn't like it" },
];

export default function WatchedModal({ movie, onClose, onComplete }: WatchedModalProps) {
  const [step, setStep] = useState<Step>("confirm");
  const [liked, setLiked] = useState("");

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass rounded-2xl p-6 w-full max-w-sm border border-[var(--border)] shadow-2xl">
        {step === "confirm" && (
          <>
            <div className="w-12 h-12 rounded-xl bg-[#7c3aed]/20 flex items-center justify-center mb-4">
              <svg width="24" height="24" fill="none" stroke="#a855f7" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">Have you watched <span className="text-[#a855f7]">{movie.title}</span>?</h3>
            <p className="text-sm text-[var(--muted-foreground)] mt-1">Marking it as watched helps us personalize your recommendations.</p>
            <div className="flex gap-3 mt-5">
              <button onClick={onClose} className="flex-1 py-2 rounded-xl border border-[var(--border)] text-sm text-[var(--muted-foreground)] hover:text-white hover:border-white/20 transition-all">
                Cancel
              </button>
              <button onClick={() => setStep("rate")} className="flex-1 py-2 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors">
                Yes, I watched it
              </button>
            </div>
          </>
        )}

        {step === "rate" && (
          <>
            <h3 className="text-lg font-bold text-white font-['Outfit'] mb-1">Did you like <span className="text-[#a855f7]">{movie.title}</span>?</h3>
            <p className="text-sm text-[var(--muted-foreground)] mb-4">Your rating improves your recommendations.</p>
            <div className="grid grid-cols-2 gap-2">
              {RATINGS.map((r) => (
                <button
                  key={r.value}
                  onClick={() => { setLiked(r.value); setStep("recommend"); }}
                  className="flex items-center gap-2 p-3 rounded-xl border border-[var(--border)] hover:border-[#7c3aed]/50 hover:bg-[#7c3aed]/10 transition-all text-sm text-white"
                >
                  <span className="text-xl">{r.emoji}</span>
                  <span>{r.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === "recommend" && (
          <>
            <div className="w-12 h-12 rounded-xl bg-[#a855f7]/20 flex items-center justify-center mb-4">
              <span className="text-2xl">🎬</span>
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">Want similar recommendations?</h3>
            <p className="text-sm text-[var(--muted-foreground)] mt-1 mb-5">
              Should we recommend movies similar to <span className="text-white font-medium">{movie.title}</span>?
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => onComplete(liked, true)}
                className="w-full py-2.5 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors"
              >
                Yes, recommend similar movies
              </button>
              <button
                onClick={() => onComplete(liked, false)}
                className="w-full py-2.5 rounded-xl border border-[var(--border)] text-sm text-[var(--muted-foreground)] hover:text-white hover:border-white/20 transition-all"
              >
                No, not now
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
