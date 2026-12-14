import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import AdminLayout from "./AdminLayout";

export default function AdminGate() {
  const { user, loading, login, logout } = useAuth();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("admin.movierec.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (loading) return <div className="min-h-screen bg-[var(--background)] flex items-center justify-center text-[var(--muted-foreground)]">Checking admin access...</div>;
  if (user?.is_admin) return <AdminLayout />;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      const authenticatedUser = await login(identifier, password);
      if (!authenticatedUser.is_admin) {
        logout();
        setError("This account does not have administrator access.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid administrator credentials.");
    }
  };

  return <div className="min-h-screen bg-[var(--background)] flex items-center justify-center px-4"><div className="w-full max-w-md glass rounded-2xl border border-[var(--border)] p-7"><div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#a855f7] flex items-center justify-center mb-5"><span className="text-white text-xl font-black">M</span></div><p className="text-xs uppercase tracking-[0.25em] text-[#a855f7] mb-2">Restricted area</p><h1 className="text-3xl font-black text-white font-['Outfit'] mb-2">Admin sign in</h1><p className="text-sm text-[var(--muted-foreground)] mb-6">Administrator credentials are required to continue.</p>{error && <p className="text-sm text-red-300 mb-4">{error}</p>}<form onSubmit={submit} className="space-y-4"><input value={identifier} onChange={e => setIdentifier(e.target.value)} autoComplete="username" className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-white" placeholder="Admin username" /><input value={password} onChange={e => setPassword(e.target.value)} type="password" autoComplete="current-password" className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-white" placeholder="Password" /><button className="w-full py-3 rounded-xl bg-[#7c3aed] text-white font-semibold">Enter Admin Panel</button></form><button onClick={() => navigate("/")} className="w-full mt-3 py-2 text-sm text-[var(--muted-foreground)] hover:text-white">Back to app</button></div></div>;
}
