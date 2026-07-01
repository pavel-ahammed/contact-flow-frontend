"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEMO_USER_IDS, getUserOrThrow } from "@/data/users";
import type { Role, User } from "@/types";

interface SessionContextValue {
  role: Role;
  setRole: (role: Role) => void;
  user: User;
  mounted: boolean;
}

const SessionContext = createContext<SessionContextValue | null>(null);

const ROLE_KEY = "cf-role";

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<Role>("client");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(ROLE_KEY) as Role | null;
    if (stored && ["client", "talent", "admin"].includes(stored)) {
      setRoleState(stored);
    }
    setMounted(true);
  }, []);

  const setRole = useCallback((next: Role) => {
    setRoleState(next);
    localStorage.setItem(ROLE_KEY, next);
  }, []);

  const user = useMemo(() => getUserOrThrow(DEMO_USER_IDS[role]), [role]);

  return (
    <SessionContext.Provider value={{ role, setRole, user, mounted }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
