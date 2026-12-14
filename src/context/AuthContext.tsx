import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { api, userApi, type ApiUser } from "../api/client";

type AuthContextValue = { user: ApiUser | null; loading: boolean; login: (username_or_email: string, password: string) => Promise<ApiUser>; register: (body: object) => Promise<void>; logout: () => void };
const AuthContext = createContext<AuthContextValue | null>(null);
const TOKEN_KEY = "watchgrid.access_token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<ApiUser | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { if (localStorage.getItem(TOKEN_KEY)) userApi.me().then(setUser).catch(() => localStorage.removeItem(TOKEN_KEY)).finally(() => setLoading(false)); else setLoading(false); }, []);
  const login = async (username_or_email: string, password: string) => { const result = await api<{ access_token: string }>("/api/auth/login", { method: "POST", body: JSON.stringify({ username_or_email, password }) }); localStorage.setItem(TOKEN_KEY, result.access_token); const authenticatedUser = await userApi.me(); setUser(authenticatedUser); return authenticatedUser; };
  const register = async (body: any) => { await api("/api/auth/register", { method: "POST", body: JSON.stringify(body) }); await login(body.username_or_email || body.username || body.email, body.password); };
  const logout = () => { localStorage.removeItem(TOKEN_KEY); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error("useAuth must be used inside AuthProvider"); return value; }
