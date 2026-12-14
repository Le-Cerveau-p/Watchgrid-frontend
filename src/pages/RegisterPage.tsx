import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { MOVIES, GENRES, LANGUAGES } from "../data/movies";
import { useAuth } from "../context/AuthContext";
import { api, movieApi, suggestionApi, toMovie } from "../api/client";
import type { Movie } from "../data/movies";

type Step = 1 | 2 | 3 | 4;

export default function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [selectedMovies, setSelectedMovies] = useState<Set<string>>(new Set());
  const [searchQ, setSearchQ] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<Set<string>>(new Set());
  const [selectedLangs, setSelectedLangs] = useState<Set<string>>(new Set());
  const [registrationMovies, setRegistrationMovies] = useState<Movie[]>(MOVIES);
  const [directorQuery, setDirectorQuery] = useState("");
  const [actorQuery, setActorQuery] = useState("");
  const [selectedDirectors, setSelectedDirectors] = useState<string[]>([]);
  const [selectedActors, setSelectedActors] = useState<string[]>([]);
  const [directorSuggestions, setDirectorSuggestions] = useState<string[]>([]);
  const [actorSuggestions, setActorSuggestions] = useState<string[]>([]);
  const { register } = useAuth();
  const [error, setError] = useState("");
  const [checkingEmail, setCheckingEmail] = useState(false);
  const continueAccount = async () => {
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name) return setError("Enter your full name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    if (form.password.length < 8) return setError("Password must be at least 8 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    setError("");
    const emailName = email.split("@")[0] || "user";
    const username = emailName.length >= 3 ? emailName : `${emailName}user`;
    setCheckingEmail(true);
    try {
      const availability = await api<{ available: boolean; email_available: boolean; username_available: boolean }>(`/api/auth/availability?email=${encodeURIComponent(email)}&username=${encodeURIComponent(username)}`);
      if (!availability.email_available) return setError("That email is already registered. Try signing in instead.");
      if (!availability.username_available) return setError("That email's username is already taken. Use a different email.");
      setStep(2);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We could not check email availability.");
    } finally {
      setCheckingEmail(false);
    }
  };
  const finishRegistration = async () => {
    setError("");
    const emailName = form.email.trim().split("@")[0] || "user";
    const username = emailName.length >= 3 ? emailName : `${emailName}user`;
    try { await register({ email: form.email.trim(), username, password: form.password, display_name: form.name.trim(), selected_movie_ids: [...selectedMovies].map(Number) }); navigate("/"); } catch (err) { setError(err instanceof Error ? err.message : "Unable to create account"); }
  };

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      const params = new URLSearchParams({ limit: "60", sort: "rating" });
      if (searchQ.trim()) params.set("query", searchQ.trim());
      if (genreFilter) params.set("genre", genreFilter);
      movieApi.list(`?${params}`).then(result => {
        if (active) setRegistrationMovies(result.items.map(toMovie));
      }).catch(() => {
        if (active) setRegistrationMovies([]);
      });
    }, 2000);
    return () => { active = false; clearTimeout(timer); };
  }, [searchQ, genreFilter]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      if (directorQuery.trim().length < 2) { setDirectorSuggestions([]); return; }
      suggestionApi.search("director", directorQuery).then(result => { if (active) setDirectorSuggestions(result.items.filter(name => !selectedDirectors.includes(name))); }).catch(() => { if (active) setDirectorSuggestions([]); });
    }, 250);
    return () => { active = false; clearTimeout(timer); };
  }, [directorQuery, selectedDirectors]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      if (actorQuery.trim().length < 2) { setActorSuggestions([]); return; }
      suggestionApi.search("cast", actorQuery).then(result => { if (active) setActorSuggestions(result.items.filter(name => !selectedActors.includes(name))); }).catch(() => { if (active) setActorSuggestions([]); });
    }, 250);
    return () => { active = false; clearTimeout(timer); };
  }, [actorQuery, selectedActors]);

  const filteredMovies = registrationMovies;

  const toggleMovie = (id: string) => {
    setSelectedMovies((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleSet = (set: Set<string>, setFn: (s: Set<string>) => void, val: string) => {
    const next = new Set(set);
    if (next.has(val)) next.delete(val); else next.add(val);
    setFn(next);
  };

  const STEPS = ["Create Account", "Pick Movies", "Preferences", "All Set!"];

  return (
    <div className="min-h-screen bg-[var(--background)] flex items-center justify-center p-4">
      <div className={`w-full ${step === 2 ? "max-w-3xl" : "max-w-md"}`}>
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#a855f7] flex items-center justify-center">
            <span className="text-white font-bold font-['Outfit']">M</span>
          </div>
          <span className="font-['Outfit'] font-bold text-xl text-white">Movie<span className="text-[#a855f7]">Rec</span></span>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((label, i) => (
            <div key={i} className="flex items-center gap-2 flex-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                i + 1 < step ? "bg-[#7c3aed] text-white" : i + 1 === step ? "bg-[#7c3aed] text-white ring-4 ring-[#7c3aed]/30" : "bg-[var(--muted)] text-[var(--muted-foreground)]"
              }`}>
                {i + 1 < step ? "✓" : i + 1}
              </div>
              <span className={`text-xs hidden sm:block ${i + 1 === step ? "text-white font-medium" : "text-[var(--muted-foreground)]"}`}>{label}</span>
              {i < STEPS.length - 1 && <div className={`flex-1 h-px ${i + 1 < step ? "bg-[#7c3aed]" : "bg-[var(--border)]"}`} />}
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-6 border border-[var(--border)]">
          {error && <p className="text-sm text-red-300 mb-4">{error}</p>}
          {/* STEP 1 */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-white font-['Outfit'] mb-1">Create your account</h2>
              <p className="text-sm text-[var(--muted-foreground)] mb-6">Start discovering movies personalized for you.</p>
              <div className="space-y-4">
                {[
                  { label: "Full Name", key: "name", type: "text", placeholder: "Alex Rivera" },
                  { label: "Email", key: "email", type: "email", placeholder: "you@email.com" },
                  { label: "Password", key: "password", type: "password", placeholder: "••••••••" },
                  { label: "Confirm Password", key: "confirm", type: "password", placeholder: "••••••••" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">{f.label}</label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] transition-all text-sm"
                    />
                  </div>
                ))}
              </div>
              <button onClick={continueAccount} disabled={checkingEmail} className="w-full mt-6 py-3 rounded-xl bg-[#7c3aed] text-white font-semibold hover:bg-[#6d28d9] transition-colors disabled:opacity-60">
                {checkingEmail ? "Checking email..." : "Continue"}
              </button>
              <p className="text-center text-sm text-[var(--muted-foreground)] mt-4">
                Already have an account?{" "}
                <Link to="/login" className="text-[#a855f7] hover:text-white transition-colors font-medium">Sign in</Link>
              </p>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-white font-['Outfit'] mb-1">Tell us what you like</h2>
              <p className="text-sm text-[var(--muted-foreground)] mb-4">
                Select at least 5 movies you've enjoyed. This helps us personalize your recommendations.
              </p>

              <div className="flex gap-3 mb-4 flex-wrap">
                <div className="relative flex-1 min-w-[180px]">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                  <input
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder="Search movies..."
                    className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all"
                  />
                </div>
                <select
                  value={genreFilter}
                  onChange={(e) => setGenreFilter(e.target.value)}
                  className="bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#7c3aed] transition-all"
                >
                  <option value="">All Genres</option>
                  {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
                <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#7c3aed]/15 border border-[#7c3aed]/30">
                  <span className="text-sm font-semibold text-[#a855f7]">{selectedMovies.size}</span>
                  <span className="text-xs text-[var(--muted-foreground)]">selected</span>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 max-h-[50vh] overflow-y-auto pr-1">
                {filteredMovies.map((movie) => {
                  const sel = selectedMovies.has(movie.id);
                  return (
                    <button key={movie.id} onClick={() => toggleMovie(movie.id)} className="relative group">
                      <div className={`rounded-xl overflow-hidden ring-2 transition-all ${sel ? "ring-[#7c3aed]" : "ring-transparent hover:ring-[#7c3aed]/40"}`}>
                        <img src={movie.poster} alt={movie.title} className="w-full aspect-[2/3] object-cover" />
                        {sel && (
                          <div className="absolute inset-0 bg-[#7c3aed]/30 flex items-center justify-center">
                            <div className="w-8 h-8 rounded-full bg-[#7c3aed] flex items-center justify-center">
                              <svg width="16" height="16" fill="none" stroke="white" strokeWidth="3" viewBox="0 0 24 24">
                                <path d="m20 6-11 11-5-5" />
                              </svg>
                            </div>
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-white mt-1 truncate text-left font-medium">{movie.title}</p>
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-3 mt-5">
                <button onClick={() => setStep(1)} className="px-5 py-2.5 rounded-xl border border-[var(--border)] text-sm text-[var(--muted-foreground)] hover:text-white transition-all">
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={selectedMovies.size < 5}
                  className="flex-1 py-2.5 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Continue {selectedMovies.size < 5 && `(${5 - selectedMovies.size} more needed)`}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-white font-['Outfit'] mb-1">Your preferences</h2>
              <p className="text-sm text-[var(--muted-foreground)] mb-6">Optional — helps us fine-tune your recommendations.</p>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Favorite Genres</label>
                  <div className="flex flex-wrap gap-2">
                    {GENRES.map((g) => (
                      <button
                        key={g}
                        onClick={() => toggleSet(selectedGenres, setSelectedGenres, g)}
                        className={`px-3 py-1.5 rounded-full text-sm border transition-all ${selectedGenres.has(g) ? "bg-[#7c3aed] border-[#7c3aed] text-white" : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[#7c3aed]/40 hover:text-white"}`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Preferred Languages</label>
                  <div className="flex flex-wrap gap-2">
                    {LANGUAGES.map((l) => (
                      <button
                        key={l}
                        onClick={() => toggleSet(selectedLangs, setSelectedLangs, l)}
                        className={`px-3 py-1.5 rounded-full text-sm border transition-all ${selectedLangs.has(l) ? "bg-[#7c3aed] border-[#7c3aed] text-white" : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[#7c3aed]/40 hover:text-white"}`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">Favorite Directors (optional)</label>
                  <div className="relative">
                    <div className="flex flex-wrap gap-2 mb-2">{selectedDirectors.map(name => <button type="button" key={name} onClick={() => setSelectedDirectors(items => items.filter(item => item !== name))} className="px-3 py-1 rounded-full bg-[#7c3aed]/20 border border-[#7c3aed]/40 text-[#c084fc] text-xs">{name} ×</button>)}</div>
                    <input value={directorQuery} onChange={e => setDirectorQuery(e.target.value)} placeholder="Search and select directors..." className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all" />
                    {directorSuggestions.length > 0 && <div className="absolute z-20 left-0 right-0 mt-1 max-h-96 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-xl">{directorSuggestions.map(name => <button type="button" key={name} onClick={() => { setSelectedDirectors(items => [...items, name]); setDirectorQuery(""); setDirectorSuggestions([]); }} className="block w-full text-left px-4 py-2 text-sm text-[var(--card-foreground)] hover:bg-[#7c3aed]/15 hover:text-white">{name}</button>)}</div>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">Favorite Actors (optional)</label>
                  <div className="relative">
                    <div className="flex flex-wrap gap-2 mb-2">{selectedActors.map(name => <button type="button" key={name} onClick={() => setSelectedActors(items => items.filter(item => item !== name))} className="px-3 py-1 rounded-full bg-[#7c3aed]/20 border border-[#7c3aed]/40 text-[#c084fc] text-xs">{name} ×</button>)}</div>
                    <input value={actorQuery} onChange={e => setActorQuery(e.target.value)} placeholder="Search and select actors..." className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all" />
                    {actorSuggestions.length > 0 && <div className="absolute z-20 left-0 right-0 mt-1 max-h-96 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-xl">{actorSuggestions.map(name => <button type="button" key={name} onClick={() => { setSelectedActors(items => [...items, name]); setActorQuery(""); setActorSuggestions([]); }} className="block w-full text-left px-4 py-2 text-sm text-[var(--card-foreground)] hover:bg-[#7c3aed]/15 hover:text-white">{name}</button>)}</div>}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(2)} className="px-5 py-2.5 rounded-xl border border-[var(--border)] text-sm text-[var(--muted-foreground)] hover:text-white transition-all">
                  Back
                </button>
                <button onClick={() => setStep(4)} className="flex-1 py-2.5 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors">
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div className="text-center py-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#a855f7] flex items-center justify-center mx-auto mb-5 glow-purple">
                <svg width="36" height="36" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="m20 6-11 11-5-5" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white font-['Outfit'] mb-2">You're all set!</h2>
              <p className="text-[var(--muted-foreground)] max-w-xs mx-auto mb-2">
                MovieRec will use your selected movies and preferences to build personalized recommendations just for you.
              </p>
              <p className="text-sm text-[#a855f7] mb-8">
                {selectedMovies.size} movies selected · {selectedGenres.size} genres · {selectedLangs.size} languages
              </p>
              <button
                onClick={finishRegistration}
                className="px-8 py-3 rounded-xl bg-[#7c3aed] text-white font-semibold hover:bg-[#6d28d9] transition-colors glow-purple"
              >
                Start Discovering
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
