import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try { await login(email, password); navigate("/"); } catch (err) { setError(err instanceof Error ? err.message : "Unable to sign in"); }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left: cinematic art */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&h=900&fit=crop&auto=format"
          alt="Cinema"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080f]/80 to-[#08080f]/20" />
        <div className="relative z-10 p-12 flex flex-col justify-end">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#a855f7] flex items-center justify-center">
              <span className="text-white font-bold text-lg font-['Outfit']">M</span>
            </div>
            <span className="font-['Outfit'] font-bold text-2xl text-white">Movie<span className="text-[#a855f7]">Rec</span></span>
          </div>
          <blockquote className="max-w-xs">
            <p className="text-2xl font-bold text-white font-['Outfit'] leading-snug">
              "Tell us what you like, and we'll help you discover what to watch next."
            </p>
          </blockquote>
        </div>
      </div>

      {/* Right: login form */}
      <div className="flex-1 lg:max-w-md flex items-center justify-center p-8 bg-[var(--background)]">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#a855f7] flex items-center justify-center">
              <span className="text-white font-bold font-['Outfit']">M</span>
            </div>
            <span className="font-['Outfit'] font-bold text-xl text-white">Movie<span className="text-[#a855f7]">Rec</span></span>
          </div>

          <h1 className="text-3xl font-bold text-white font-['Outfit'] mb-1">Welcome back</h1>
          <p className="text-[var(--muted-foreground)] mb-8">Sign in to your account to continue.</p>
          {error && <p className="text-sm text-red-300 mb-4">{error}</p>}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] transition-all text-sm"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-sm font-medium text-[var(--card-foreground)]">Password</label>
                <button type="button" className="text-xs text-[#a855f7] hover:text-white transition-colors">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 pr-10 text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-white transition-colors"
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {showPass
                      ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></>
                      : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                    }
                  </svg>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#7c3aed] text-white font-semibold hover:bg-[#6d28d9] active:scale-[0.98] transition-all glow-purple"
            >
              Sign In
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-[var(--border)]" />
            <span className="text-xs text-[var(--muted-foreground)]">or continue with</span>
            <div className="flex-1 h-px bg-[var(--border)]" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {["Google", "Apple"].map((provider) => (
              <button
                key={provider}
                className="py-2.5 rounded-xl border border-[var(--border)] text-sm text-[var(--card-foreground)] hover:border-[#7c3aed]/40 hover:bg-[#7c3aed]/5 transition-all flex items-center justify-center gap-2"
              >
                <span className="text-base">{provider === "Google" ? "G" : ""}</span>
                {provider}
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-[var(--muted-foreground)] mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-[#a855f7] hover:text-white transition-colors font-medium">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
