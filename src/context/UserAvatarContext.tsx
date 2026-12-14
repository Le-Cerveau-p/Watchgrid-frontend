import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

const STORAGE_KEY = "watchgrid.profileAvatar";

type UserAvatarContextValue = {
  avatarUrl: string | null;
  setAvatarUrl: (value: string | null) => void;
  clearAvatarUrl: () => void;
};

const UserAvatarContext = createContext<UserAvatarContextValue | undefined>(undefined);

function readStoredAvatar() {
  if (typeof window === "undefined") return null;

  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored && stored.trim().length > 0 ? stored : null;
}

export function UserAvatarProvider({ children }: { children: ReactNode }) {
  const [avatarUrl, setAvatarUrlState] = useState<string | null>(() => readStoredAvatar());

  useEffect(() => {
    if (avatarUrl) {
      window.localStorage.setItem(STORAGE_KEY, avatarUrl);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [avatarUrl]);

  const value = useMemo<UserAvatarContextValue>(
    () => ({
      avatarUrl,
      setAvatarUrl: setAvatarUrlState,
      clearAvatarUrl: () => setAvatarUrlState(null),
    }),
    [avatarUrl],
  );

  return <UserAvatarContext.Provider value={value}>{children}</UserAvatarContext.Provider>;
}

export function useUserAvatar() {
  const context = useContext(UserAvatarContext);
  if (!context) {
    throw new Error("useUserAvatar must be used within a UserAvatarProvider");
  }
  return context;
}
